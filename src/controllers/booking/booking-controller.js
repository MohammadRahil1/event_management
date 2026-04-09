const { bookingService } = require('../../services');
const { response } = require('../../utils');
const { catchAsync } = require('../../utils/utils-helper');

const createBooking = catchAsync(async (req, res) => {
  const seats = Number(req.body.seats || 1);
  if (!Number.isInteger(seats) || seats < 1) {
    return res.status(400).json(response.errorResponse('Seats must be a positive integer', 400));
  }

  const bookingData = await bookingService.bookEvent({
    eventId: req.params.eventId,
    userId: req.user._id,
    seats,
  });

  return res.status(201).json(
    response.successResponse(
      { booking: bookingData.booking, event: bookingData.event },
      'Booking created successfully'
    )
  );
});

const myBookings = catchAsync(async (req, res) => {
  const bookings = await bookingService.listBookings(req.user._id, req.query.page, req.query.limit);
  return res.status(200).json(response.successResponse(bookings));
});

const exportBookings = catchAsync(async (req, res) => {
  const csv = await bookingService.exportBookingsCsv();
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="bookings.csv"');
  return res.status(200).send(csv);
});

module.exports = {
  createBooking,
  myBookings,
  exportBookings,
};
