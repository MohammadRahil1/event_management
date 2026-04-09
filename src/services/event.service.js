const { EventModel } = require('../models');

const createEvent = async ({ name, date, capacity }) => {
  return EventModel.create({
    name,
    date,
    capacity,
    availableSeats: capacity,
  });
};

const getEvents = async ({ page = 1, limit = 10, start, end }) => {
  const query = { is_deleted: false };

  if (start || end) {
    query.date = {};
    if (start) {
      query.date.$gte = new Date(start);
    }
    if (end) {
      query.date.$lte = new Date(end);
    }
  }

  return EventModel.paginate(query, {
    page: parseInt(page, 10),
    limit: parseInt(limit, 10),
    sort: { date: 1 },
    lean: true,
    customLabels: {
      docs: 'items',
      totalDocs: 'totalItems',
    },
  });
};

const updateEvent = async (id, payload) => {
  const event = await EventModel.findOne({ _id: id, is_deleted: false });
  if (!event) {
    return null;
  }

  const previousCapacity = event.capacity;
  const previousAvailableSeats = event.availableSeats;
  const bookedSeats = previousCapacity - previousAvailableSeats;

  if (payload.name !== undefined) {
    event.name = payload.name;
  }

  if (payload.date !== undefined) {
    event.date = payload.date;
  }

  if (payload.capacity !== undefined) {
    if (payload.capacity < bookedSeats) {
      throw new Error('Capacity cannot be less than already booked seats');
    }
    event.capacity = payload.capacity;
    event.availableSeats = payload.capacity - bookedSeats;
  }

  if (payload.availableSeats !== undefined) {
    if (payload.availableSeats > event.capacity) {
      throw new Error('Available seats cannot exceed capacity');
    }
    if (payload.availableSeats < 0) {
      throw new Error('Available seats cannot be negative');
    }
    event.availableSeats = payload.availableSeats;
  }

  await event.save();
  return event;
};

const deleteEvent = async (id) => {
  const event = await EventModel.findOne({ _id: id, is_deleted: false });
  if (!event) {
    return null;
  }
  event.is_deleted = true;
  await event.save();
  return event;
};

module.exports = {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
};
