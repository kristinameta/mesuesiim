<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = Booking::with('teacher.user')
            ->where('user_id', $request->user()->id)
            ->orderBy('scheduled_at', 'desc')
            ->get();

        return response()->json($bookings);
    }

    public function store(Request $request)
    {
        $request->validate([
            'teacher_id' => 'required|exists:teachers,id',
            'scheduled_at' => 'required|date|after:now',
            'duration_minutes' => 'required|integer|min:30|max:180',
            'type' => 'required|in:online,in_person',
            'notes' => 'nullable|string|max:500',
        ]);

        $teacher = \App\Models\Teacher::findOrFail($request->teacher_id);

        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'teacher_id' => $request->teacher_id,
            'scheduled_at' => $request->scheduled_at,
            'duration_minutes' => $request->duration_minutes,
            'type' => $request->type,
            'price' => $teacher->price_per_hour * ($request->duration_minutes / 60),
            'notes' => $request->notes,
            'status' => 'pending',
        ]);

        return response()->json($booking->load('teacher.user'), 201);
    }
}