<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;

class MessageController extends Controller
{
    public function sendMessage(Request $request)
    {
        $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'message' => 'required|string|max:1000',
        ]);

        $receiver = User::findOrFail($request->receiver_id);

        $message = Message::create([
            'sender_id' => $request->user()->id,
            'receiver_id' => $request->receiver_id,
            'message' => $request->message,
            'is_delivered' => $receiver->is_online,
        ]);

        broadcast(new \App\Events\MessageSent($message))->toOthers();

        return response()->json($message->load('sender', 'receiver'));
    }

    public function getMessages(Request $request, $userId)
    {
        $messages = Message::where(function($query) use ($request, $userId) {
            $query->where('sender_id', $request->user()->id)
                  ->where('receiver_id', $userId);
        })->orWhere(function($query) use ($request, $userId) {
            $query->where('sender_id', $userId)
                  ->where('receiver_id', $request->user()->id);
        })
        ->with(['sender:id,name,email', 'receiver:id,name,email'])
        ->orderBy('created_at', 'asc')
        ->get();

        Message::where('receiver_id', $request->user()->id)
            ->where('sender_id', $userId)
            ->where('is_read', false)
            ->update(['is_read' => true, 'read_at' => now()]);

        return response()->json($messages);
    }

    public function getUndeliveredMessages(Request $request)
    {
        $messages = Message::where('receiver_id', $request->user()->id)
            ->where('is_delivered', false)
            ->with('sender:id,name,email')
            ->get();

        Message::where('receiver_id', $request->user()->id)
            ->where('is_delivered', false)
            ->update(['is_delivered' => true]);

        return response()->json($messages);
    }

    public function getConversations(Request $request)
    {
        $conversations = Message::select('*')
            ->whereIn('id', function($query) use ($request) {
                $query->select(DB::raw('MAX(id)'))
                    ->from('messages')
                    ->where(function($q) use ($request) {
                        $q->where('sender_id', $request->user()->id)
                          ->orWhere('receiver_id', $request->user()->id);
                    })
                    ->groupBy(DB::raw('LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id)'));
            })
            ->with(['sender:id,name,email,is_online', 'receiver:id,name,email,is_online'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function($message) use ($request) {
                $otherUser = $message->sender_id === $request->user()->id ? $message->receiver : $message->sender;
                return [
                    'user' => $otherUser,
                    'last_message' => $message->message,
                    'last_message_time' => $message->created_at,
                    'unread_count' => Message::where('sender_id', $otherUser->id)
                        ->where('receiver_id', $request->user()->id)
                        ->where('is_read', false)
                        ->count(),
                ];
            });

        return response()->json($conversations);
    }
}