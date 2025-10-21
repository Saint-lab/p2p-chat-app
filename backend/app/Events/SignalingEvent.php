<?php
namespace App\Events;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;

class SignalingEvent implements ShouldBroadcast {
    public $toUser;
    public $fromUser;
    public $type;
    public $payload;
    public function __construct($toUser, $fromUser, $type, $payload) {
        $this->toUser = $toUser;
        $this->fromUser = $fromUser;
        $this->type = $type;
        $this->payload = $payload;
    }
    public function broadcastOn() {
        // channel per-user: "private-user.{id}"
        return new PrivateChannel('user.' . $this->toUser);
    }
    public function broadcastWith() {
        return ['from'=>$this->fromUser,'type'=>$this->type,'payload'=>$this->payload];
    }
}
