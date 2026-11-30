<?php

use App\Models\Activity;
use App\Models\ContactMessage;
use App\Models\Programme;
use App\Models\Story;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

/*
| Pre-launch smoke tests: every page renders with the props the server-side
| render needs for titles, descriptions and link previews.
*/

beforeEach(function () {
    config(['app.url' => 'https://unclippedwingsfoundation.org']);
    $this->seed();
});

it('renders every public page with SEO props', function (string $url, string $component) {
    $this->get($url)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component($component)
            ->where('seo.canonical', 'https://unclippedwingsfoundation.org'.($url === '/' ? '/' : $url))
            ->where('seo.image', 'https://unclippedwingsfoundation.org/images/og-default.jpg')
            ->where('site.name', 'Unclipped Wings')
            ->has('site.footer.description')
            ->has('settings.phone')
            ->missing('settings.notify_email'));
})->with([
    'home' => ['/', 'site/home'],
    'about' => ['/about', 'site/about'],
    'our focus' => ['/our-focus', 'site/focus'],
    'programmes' => ['/programmes', 'site/programmes'],
    'stories' => ['/stories', 'site/stories'],
    'contact' => ['/contact', 'site/contact'],
]);

it('renders every published story', function () {
    Story::published()->get()->each(fn (Story $story) => $this->get("/stories/{$story->slug}")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/story')
            ->where('story.slug', $story->slug)
            ->where('seo.canonical', "https://unclippedwingsfoundation.org/stories/{$story->slug}")));
});

it('serves the sitemap, robots file and login page', function () {
    $this->get('/sitemap.xml')->assertOk();
    $this->get('/login')->assertOk();
    expect(public_path('robots.txt'))->toBeFile(); // served by nginx from public/
});

it('hides unpublished stories everywhere', function () {
    $draft = Story::factory()->create(['slug' => 'secret-draft', 'is_published' => false]);

    $this->get('/stories/secret-draft')->assertNotFound();
    $this->get('/stories')->assertInertia(fn (Assert $page) => $page
        ->where('stories', fn ($stories) => collect($stories)->pluck('slug')->doesntContain($draft->slug)));
    $this->get('/sitemap.xml')->assertDontSee('secret-draft');
});

it('renders every admin page for admins', function () {
    $this->actingAs(User::factory()->admin()->create());

    $message = ContactMessage::create(['first_name' => 'Ama', 'contact' => 'ama@example.com', 'message' => 'Hello.']);
    $urls = [
        '/admin' => 'admin/dashboard',
        '/admin/stories' => 'admin/stories/index',
        '/admin/stories/create' => 'admin/stories/create',
        '/admin/stories/'.Story::first()->id.'/edit' => 'admin/stories/edit',
        '/admin/programmes' => 'admin/programmes/index',
        '/admin/programmes/create' => 'admin/programmes/create',
        '/admin/programmes/'.Programme::first()->id.'/edit' => 'admin/programmes/edit',
        '/admin/activities' => 'admin/activities/index',
        '/admin/activities/create' => 'admin/activities/create',
        '/admin/activities/'.Activity::first()->id.'/edit' => 'admin/activities/edit',
        '/admin/messages' => 'admin/messages/index',
        "/admin/messages/{$message->id}" => 'admin/messages/show',
        '/admin/settings' => 'admin/settings',
        '/admin/users' => 'admin/users/index',
        '/admin/users/create' => 'admin/users/create',
    ];

    foreach ($urls as $url => $component) {
        $this->get($url)->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component($component)
            ->has('adminNav', 7));
    }
});

it('keeps every admin URL behind login', function () {
    $story = Story::first();

    $this->get('/admin/settings')->assertRedirect('/login');
    $this->put('/admin/settings', [])->assertRedirect('/login');
    $this->delete("/admin/stories/{$story->id}")->assertRedirect('/login');
    $this->post('/admin/users', [])->assertRedirect('/login');

    expect(Story::find($story->id))->not->toBeNull();
});
