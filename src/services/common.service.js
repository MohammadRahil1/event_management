/**
 * create
 * @param {object} Body
 * @return {promise}
 */
const create = async (Model, Body) => {
    return Model.create(Body);
};

/**
 * Get list
 * @returns {Promise<Request}
 */

const getList = async (Model, match = {}, sort = {}) => {
    return Model.find(match).sort(sort);
}

const getListWithPaginate = async (Model, match = {}, sort = {}, page = 1, limit = 10, selectFields = '', populate = false) => {
    const options = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        sort: sort,
        select: selectFields, //select: 'name email is_active', Return only specific fields
        lean: true, // Returns plain JavaScript objects instead of Mongoose documents
        customLabels: {
            docs: 'items',
            totalDocs: 'totalItems'
        }
    };
    if (populate) {
        options.populate = populate // Add populate if provided
    }

    return Model.paginate(match, options);
};


/**
 * Get by Id
 * @param {string} Id
 * @returns {Promise}
 */
const getById = async (Model, id, populate = null, aggregate = null) => {
    let query = Model.findById(id);
    if (populate) {
        query = query.populate(populate); // Apply population if requested
    }
    if (aggregate) {
        query = query.aggregate(
            aggregate
        )
    }
    return query.exec(); // Execute the query
};

/**
 * get a document by any field
 * @param {object} Model
 * @param {object} query
 * @returns {Promise}
 */
const getByField = async (Model, query, sort = { _id: -1 }) => {
    return Model.findOne(query).sort(sort);
}

/**
 * Update an existing object
 * @param {string} id - The ID of the object to update
 * @param {object} data - The updated data
 * @returns {Promise} - The updated object
 */
const update = async (Model, id, data) => {
    return Model.findOneAndUpdate({ _id: id }, { ...data }, { new: true });
}

/**
 * Delete an existing object
 *  @param {string} id - The ID of the object to delete
 *  @returns {Promise<void>} - Promise indicating the success of deletion
 */
const deleteData = async (Model, id) => {
    await Model.findOneAndDelete(id)
}

module.exports = {
    create,
    getById,
    getList,
    getByField,
    update,
    deleteData,
    getListWithPaginate,
}