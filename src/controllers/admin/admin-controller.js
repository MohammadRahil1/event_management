const { catchAsync } = require('../../utils/utils-helper')
const { commonService } = require('../../services')
const { response } = require('../../utils')
const { AdminModel } = require('../../models')

const create = catchAsync(async (req, res) => {
    const admin = await commonService.create(AdminModel, req.body)
    return res.json(response.successResponse({ admin }))
})

const getAdminList = catchAsync(async (req, res) => {
    const {
        page = 1,
        limit = 10,
        selectFields = 'name email is_active',
        search = '',
        status,
        sortBy = 'createdAt',
        sortOrder = 'desc'
    } = req.body

    // Validate that page and limit are positive integers
    const validPage = Math.max(1, parseInt(page, 10));
    const validLimit = Math.max(1, parseInt(limit, 10));

    const match = { is_deleted: false };

    // Add search functionality
    if (search) {
        match.$or = [
            { name: { $regex: search, $options: 'i' } },  // Case-insensitive name search
            { email: { $regex: search, $options: 'i' } }  // Case-insensitive email search
        ];
    }

    // Add status filter
    if (status !== undefined) {
        match.is_active = status === true || status === 'true';
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    try {
        const adminList = await commonService.getListWithPaginate(AdminModel, match, sort, validPage, validLimit, selectFields)
        return res.status(200).json(response.successResponse({ adminList }))
    } catch (error) {
        return res.status(500).json(response.errorResponse(error.message));
    }
})

const getById = catchAsync(async (req, res) => {
    const admin = await commonService.getById(AdminModel, { _id: req.params.id, is_deleted: 0 })
    if (!admin) {
        return res.status(404).json(response.errorResponse('Admin not found'))
    }
    return res.json(response.successResponse({ admin }))
})

const update = catchAsync(async (req, res) => {
    const admin = await commonService.update(AdminModel, req.params.id, req.body)
    return res.json(response.successResponse({ admin }))
})

const deleteAdmin = catchAsync(async (req, res) => {
    const admin = await commonService.getById(AdminModel, req.params.id)

    if (!admin) {
        return res.status(404).json(response.errorResponse('Admin not found'))
    }

    admin.is_deleted = true;
    await admin.save()

    return res.json(response.successResponse({ admin }));
})

const toggleAdminStatus = catchAsync(async (req, res) => {
    const admin = await commonService.getById(AdminModel, req.params.id)

    if (!admin) {
        return res.status(404).json(response.errorResponse({ message: 'admin not found' }))
    }

    admin.is_active = !admin.is_active
    await admin.save()

    return res.json(response.successResponse({ message: 'Category updated sucessfully', admin }))
})

module.exports = {
    create,
    getAdminList,
    getById,
    update,
    deleteAdmin,
    toggleAdminStatus,
}