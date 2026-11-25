<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'site/home')->name('home');

// Temporary component review page. Remove in phase 08.
if (app()->environment('local')) {
    Route::inertia('/_kit', 'site/kit')->name('kit');
}
