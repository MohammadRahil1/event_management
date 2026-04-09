const { eventService } = require('../../services');
const { response } = require('../../utils');
const { catchAsync } = require('../../utils/utils-helper');

const createEvent = catchAsync(async (req, res) => {
  const event = await eventService.createEvent(req.body);
  return res.status(201).json(response.successResponse({ event }, 'Event created successfully'));
});

const getEvents = catchAsync(async (req, res) => {
  const events = await eventService.getEvents(req.query);
  return res.status(200).json(response.successResponse(events));
});

const updateEvent = catchAsync(async (req, res) => {
  const event = await eventService.updateEvent(req.params.id, req.body);
  if (!event) {
    return res.status(404).json(response.errorResponse('Event not found', 404));
  }
  return res.status(200).json(response.successResponse({ event }, 'Event updated successfully'));
});

const deleteEvent = catchAsync(async (req, res) => {
  const event = await eventService.deleteEvent(req.params.id);
  if (!event) {
    return res.status(404).json(response.errorResponse('Event not found', 404));
  }
  return res.status(200).json(response.successResponse({ event }, 'Event deleted successfully'));
});

module.exports = {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
};
