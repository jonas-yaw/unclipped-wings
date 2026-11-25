<?php

use App\Models\Programme;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    Storage::fake('public');
    $this->actingAs(User::factory()->admin()->create());
});

function programmeData(array $overrides = []): array
{
    return [
        'title' => 'Peer support circles',
        'slug' => '',
        'description' => 'Small groups that meet every month.',
        'image_position' => '50% 30%',
        'is_published' => true,
        ...$overrides,
    ];
}

it('creates a programme with an uploaded image', function () {
    Programme::create(['title' => 'Existing', 'description' => 'Already here.', 'sort_order' => 1]);

    $this->post('/admin/programmes', programmeData([
        'image' => UploadedFile::fake()->image('circle.jpg', 1200, 900),
    ]))->assertRedirect('/admin/programmes')->assertSessionHas('success', 'Programme created.');

    $programme = Programme::where('slug', 'peer-support-circles')->firstOrFail();

    expect($programme->image)->toStartWith('programmes/')
        ->and($programme->image_position)->toBe('50% 30%')
        ->and($programme->sort_order)->toBe(1)
        ->and($programme->image_url)->toContain('/storage/programmes/');
    Storage::disk('public')->assertExists($programme->image);

    $this->get('/programmes')->assertInertia(fn (Assert $page) => $page
        ->where('programmes.0.title', 'Peer support circles'));
});

it('rejects images that are too large or the wrong type', function () {
    $this->post('/admin/programmes', programmeData([
        'image' => UploadedFile::fake()->create('big.jpg', 5000, 'image/jpeg'),
    ]))->assertSessionHasErrors('image');

    $this->post('/admin/programmes', programmeData([
        'image' => UploadedFile::fake()->create('notes.pdf', 100, 'application/pdf'),
    ]))->assertSessionHasErrors('image');

    $this->post('/admin/programmes', programmeData(['image_position' => 'url(x)']))
        ->assertSessionHasErrors('image_position');

    expect(Programme::count())->toBe(0);
});

it('keeps the image when none is chosen and replaces it when one is', function () {
    $old = UploadedFile::fake()->image('old.jpg')->store('programmes', 'public');
    $programme = Programme::create([...programmeData(), 'slug' => 'peer', 'image' => $old]);

    $this->put("/admin/programmes/{$programme->id}", programmeData(['title' => 'Renamed', 'slug' => 'peer']))
        ->assertRedirect('/admin/programmes');

    expect($programme->fresh()->image)->toBe($old)
        ->and($programme->fresh()->title)->toBe('Renamed');

    $this->post("/admin/programmes/{$programme->id}", [
        ...programmeData(['slug' => 'peer']),
        '_method' => 'put',
        'image' => UploadedFile::fake()->image('new.png'),
    ])->assertRedirect('/admin/programmes');

    $new = $programme->fresh()->image;
    expect($new)->not->toBe($old);
    Storage::disk('public')->assertMissing($old);
    Storage::disk('public')->assertExists($new);
});

it('leaves seeded images alone when a programme is deleted', function () {
    $programme = Programme::create([...programmeData(), 'image' => '/images/programme-community.jpg']);

    $this->delete("/admin/programmes/{$programme->id}")->assertRedirect('/admin/programmes');

    expect(Programme::count())->toBe(0);
});

it('hides unpublished programmes from the site', function () {
    Programme::create([...programmeData(), 'is_published' => false]);

    $this->get('/programmes')->assertInertia(fn (Assert $page) => $page->has('programmes', 0));
});
