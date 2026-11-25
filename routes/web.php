<?php

use App\Http\Controllers\Site\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

// Temporary component review page. Remove in phase 08.
if (app()->environment('local')) {
    Route::inertia('/_kit', 'site/kit')->name('kit');
}
