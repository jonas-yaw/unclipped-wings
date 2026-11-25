<?php

use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/our-focus', [PageController::class, 'focus'])->name('focus');

// Temporary component review page. Remove in phase 08.
if (app()->environment('local')) {
    Route::inertia('/_kit', 'site/kit')->name('kit');
}
