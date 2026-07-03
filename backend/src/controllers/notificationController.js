// Basic notification stub

export const getNotifications = async (req, res) => {
  try {
    // In a real app, fetch from Notification model
    res.json([
      { id: 1, message: 'Welcome to Classio LMS!', read: false },
    ]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
