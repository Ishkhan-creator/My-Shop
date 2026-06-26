import Contact from "../models/contact.js";


// =====================================================
// SEND CONTACT MESSAGE (PUBLIC)
// =====================================================

export const SendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // VALIDATION
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newMessage = await Contact.create({
      name,
      email,
      message,
      user: req.user ? req.user._id : null, // optional user
    });

    return res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: newMessage,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET ALL MESSAGES (ADMIN)
// =====================================================

export const GetMessages = async (req, res) => {
  try {
    const messages = await Contact.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: messages.length,
      messages,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET SINGLE MESSAGE
// =====================================================

export const GetSingleMessage = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id)
      .populate("user", "name email");

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    return res.status(200).json({
      success: true,
      message,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// MARK AS READ
// =====================================================

export const MarkAsRead = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    message.isRead = true;

    await message.save();

    return res.status(200).json({
      success: true,
      message: "Marked as read",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// DELETE MESSAGE
// =====================================================

export const DeleteMessage = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    await message.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Message deleted",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};