<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Events\SignalingEvent;

class SignalingController extends Controller {
    public function offer(Request $r) {
        $to = $r->input('to'); // receiver id
        $payload = $r->only(['offer','sdpType']);
        broadcast(new SignalingEvent($to, auth()->user()->id, 'offer', $payload));
        return response()->json(['ok'=>true]);
    }
    public function answer(Request $r) {
        $to = $r->input('to');
        $payload = $r->only(['answer','sdpType']);
        broadcast(new SignalingEvent($to, auth()->user()->id, 'answer', $payload));
        return response()->json(['ok'=>true]);
    }
    public function candidate(Request $r) {
        $to = $r->input('to');
        $payload = $r->only(['candidate']);
        broadcast(new SignalingEvent($to, auth()->user()->id, 'candidate', $payload));
        return response()->json(['ok'=>true]);
    }
}
