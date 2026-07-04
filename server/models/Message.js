import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    conversationId: String, // For grouping messages
    content: String,
    attachmentUrl: String,
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: Date,
    deletedBy: [mongoose.Schema.Types.ObjectId],
  },
  { timestamps: true }
);

messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ senderId: 1, recipientId: 1 });

export default mongoose.model('Message', messageSchema);
