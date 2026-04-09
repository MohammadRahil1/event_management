const { BookingModel, EventModel } = require('../models');

const bookEvent = async ({ eventId, userId, seats = 1 }) => {
  const event = await EventModel.findOneAndUpdate(
    { _id: eventId, is_deleted: false, availableSeats: { $gte: seats } },
    { $inc: { availableSeats: -seats } },
    { new: true }
  );

  if (!event) {
    throw new Error('Event is full or unavailable');
  }

  try {
    const booking = await BookingModel.create({
      user: userId,
      event: eventId,
      seats,
    });
    return { booking, event };
  } catch (error) {
    // Roll back seat decrement if booking write fails.
    await EventModel.findByIdAndUpdate(eventId, { $inc: { availableSeats: seats } });
    throw error;
  }
};

const listBookings = async (userId, page = 1, limit = 10) => {
  return BookingModel.paginate(
    { user: userId, is_deleted: false },
    {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort: { createdAt: -1 },
      populate: ['event'],
      lean: true,
      customLabels: {
        docs: 'items',
        totalDocs: 'totalItems',
      },
    }
  );
};

const exportBookingsCsv = async () => {
  const bookings = await BookingModel.find({ is_deleted: false })
    .populate('event', 'name date')
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .lean();

  const header = 'bookingId,userName,userEmail,eventName,eventDate,seats,bookedAt';
  const rows = bookings.map((booking) => {
    const values = [
      booking._id,
      booking.user?.name || '',
      booking.user?.email || '',
      booking.event?.name || '',
      booking.event?.date ? new Date(booking.event.date).toISOString() : '',
      booking.seats,
      booking.createdAt ? new Date(booking.createdAt).toISOString() : '',
    ];

    return values.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',');
  });

  return [header, ...rows].join('\n');
};

module.exports = {
  bookEvent,
  listBookings,
  exportBookingsCsv,
};
