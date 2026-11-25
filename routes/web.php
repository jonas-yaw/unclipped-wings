<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\StoryController as AdminStoryController;
use App\Http\Controllers\Site\ContactController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\PageController;
use App\Http\Controllers\Site\ProgrammeController;
use App\Http\Controllers\Site\StoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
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
});

// Temporary component review page. Remove in phase 08.
if (app()->environment('local')) {
    Route::inertia('/_kit', 'site/kit')->name('kit');
}
