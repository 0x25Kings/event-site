<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Public Routes
Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/events', function () {
    return Inertia::render('Events');
})->name('events');

Route::get('/events/{slug}', function ($slug) {
    return Inertia::render('EventDetail', ['slug' => $slug]);
})->name('events.show');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::get('/submit-event', function () {
    return Inertia::render('SubmitEvent');
})->name('submit-event');

// Legacy welcome route (redirect to home)
Route::get('/welcome', function () {
    return redirect('/');
});

// Dashboard (protected)
Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

require __DIR__.'/settings.php';
