const { adminAuthService, tokenService } = require("../../services");
const { response } = require("../../utils");
const { catchAsync } = require("../../utils/utils-helper");

const login = catchAsync(async (req, res) => {
    const { email, password } = req.body

    const admin = await adminAuthService.loginWithEmailAndPassword(email, password)
    if(!admin) {
        return res.status(422).json(response.errorResponse('Invalid email or password', 401))
    }

    const token = await tokenService.generateAuthTokens(admin, "ACCESS_ADMIN", "admin")
    return res.json(response.successResponse({ admin, token }))
})

const profile = catchAsync(async (req, res) => {
    const admin = req.user;
    if (admin) {
        return res.status(200).json(response.successResponse({ admin }));
    } 
    return res.status(400).json(response.errorResponse('Admin Not Found', 400));
});

module.exports = {
    login,
    profile,
}
