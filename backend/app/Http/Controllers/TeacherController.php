<?php

namespace App\Http\Controllers;

use App\Models\Teacher;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function index(Request $request)
    {
        $teachers = Teacher::with('user')
            ->when($request->subject, function ($query) use ($request) {
                $query->where('subject', 'like', '%' . $request->subject . '%');
            })
            ->when($request->location, function ($query) use ($request) {
                $query->where('location', 'like', '%' . $request->location . '%');
            })
            ->when($request->online, function ($query) {
                $query->where('online', true);
            })
            ->orderBy('rating', 'desc')
            ->get();

        return response()->json($teachers);
    }

    public function show($id)
    {
        $teacher = Teacher::with('user')->findOrFail($id);

        return response()->json($teacher);
    }
}