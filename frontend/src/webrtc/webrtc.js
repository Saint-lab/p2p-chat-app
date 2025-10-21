// a compact WebRTC helper for DataChannel P2P and HTTP signaling
import api from '../api';

const configuration = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
}

export async function createPeerConnection({ onDataMessage, onIceCandidate }) {
  const pc = new RTCPeerConnection(configuration)

  // Data channel (for caller)
  const dc = pc.createDataChannel('chat')
  dc.onopen = () => console.log('DataChannel open')
  dc.onmessage = (ev) => {
    const payload = ev.data
    try {
      onDataMessage({ id: Date.now(), message: payload, sender_id: 'peer', created_at: new Date().toISOString() })
    } catch (e) {
      console.error(e)
    }
  }

  pc.onicecandidate = (event) => {
    if (event.candidate && onIceCandidate) {
      onIceCandidate(event.candidate)
    }
  }

  // when remote creates data channel (callee)
  pc.ondatachannel = (ev) => {
    const remoteDc = ev.channel
    remoteDc.onmessage = (ev2) => {
      try {
        onDataMessage({ id: Date.now(), message: ev2.data, sender_id: 'peer', created_at: new Date().toISOString() })
      } catch (e) { console.error(e) }
    }
  }

  // helper to send offer (caller)
  const sendOffer = async ({ to }) => {
    const offer = await pc.createOffer()
    await pc.setLocalDescription(offer)
    // send offer to signaling endpoint; server should forward to 'to' user or store it
    await api.post('/signaling/offer', { to, offer: offer.sdp, sdpType: offer.type })
    // then the server should cause the callee to return answer via signaling/answer endpoint OR webhook
  }

  // expose sendAnswer (for callee)
  const sendAnswer = async ({ to }) => {
    const answer = await pc.createAnswer()
    await pc.setLocalDescription(answer)
    await api.post('/signaling/answer', { to, answer: answer.sdp, sdpType: answer.type })
  }

  return { pc, dc, sendOffer, sendAnswer }
}

export function sendDataChannelMessage(dc, message) {
  try { dc.send(message) } catch (e) { console.error('send failed', e) }
}
