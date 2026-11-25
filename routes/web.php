<?php

use App\Http\Controllers\Admin\ActivityController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MessageController;
use App\Http\Controllers\Admin\ProgrammeController as AdminProgrammeController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\StoryController as AdminStoryController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Site\ContactController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\PageController;
use App\Http\Controllers\Site\ProgrammeController;
use App\Http\Controllers\Site\SitemapController;
use App\Http\Controllers\Site\StoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/our-focus', [PageController::class, 'focus'])->name('focus');
Route::get('/programmes', [ProgrammeController::class, 'index'])->name('programmes');
Route::get('/stories', [StoryController::class, 'index'])->name('stories');
Route::get('/stories/{story:slug}', [StoryController::class, 'show'])->name('stories.show');
Route::get('/contact', [ContactController::class, 'show'])->name('contact');
Route::post('/contact', [ContactController::class, 'send'])
    ->middleware('throttle:5,1')
    ->name('contact.send');

Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
    Route::get('/', DashboardController::class)->name('dashboard');
    Route::resource('stories', AdminStoryController::class)->except('show');
    Route::post('stories/{story}/move', [AdminStoryController::class, 'move'])->name('stories.move');

    Route::resource('programmes', AdminProgrammeController::class)->except('show');
    Route::post('programmes/{programme}/move', [AdminProgrammeController::class, 'move'])->name('programmes.move');

    Route::resource('activities', ActivityController::class)->except('show');
    Route::post('activities/{activity}/move', [ActivityController::class, 'move'])->name('activities.move');

    Route::delete('messages', [MessageController::class, 'bulkDestroy'])->name('messages.bulk-destroy');
    Route::resource('messages', MessageController::class)->only(['index', 'show', 'destroy']);
    Route::post('messages/{message}/unread', [MessageController::class, 'unread'])->name('messages.unread');

    Route::get('settings', [SettingsController::class, 'edit'])->name('settings.edit');
    Route::put('settings', [SettingsController::class, 'update'])->name('settings.update');

    Route::resource('users', UserController::class)->only(['index', 'create', 'store', 'destroy']);
});
