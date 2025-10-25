<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('schema', function () {
    return Inertia::render('Schema');
})->name('schema');

Route::get('laboratory', function () {
    return Inertia::render('Laboratory');
})->name('laboratory');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
