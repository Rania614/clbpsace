export interface ChatSender {
  id: number
  name: string
  avatarUrl: string | null
}

export interface ChatMessage {
  id: number
  text: string
  isEdited: boolean
  sender: ChatSender
  replyTo: { id: number; text: string; senderName: string } | null
  createdAt: string
}

export interface SendMessageInput {
  message: string
  parent_id?: number
}
