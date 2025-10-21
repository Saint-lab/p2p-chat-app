<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function search(Request $request)
    {
        $search = $request->query('q');
        
        if (!$search) {
            return response()->json([]);
        }

        $users = User::where('id', '!=', $request->user()->id)
            ->where(function($query) use ($search) {
                $query->where('email', 'like', "%{$search}%")
                      ->orWhere('mobile', 'like', "%{$search}%")
                      ->orWhere('name', 'like', "%{$search}%");
            })
            ->select('id', 'name', 'email', 'mobile', 'is_online', 'last_seen')
            ->limit(10)
            ->get();

        return response()->json($users);
    }

    public function getOnlineUsers(Request $request)
    {
        $users = User::where('id', '!=', $request->user()->id)
            ->where('is_online', true)
            ->select('id', 'name', 'email', 'mobile', 'is_online', 'last_seen')
            ->get();

        return response()->json($users);
    }

    public function updateOnlineStatus(Request $request)
    {
        $request->user()->markAsOnline();

        return response()->json(['status' => 'online']);
    }
}