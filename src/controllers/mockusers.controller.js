const getMockUsers = (mockUsersService) => async(req, res) => {
    const { totalUsers } = req.body;
    console.log(totalUsers);
    
    const mockUsers = await mockUsersService.getMockUsers({ totalUsers });

    res.send({
        status: "success",
        data: mockUsers,
    });
}

const createMockUsers = (mockUsersService) => async(req, res) => {
    const { users, pets } = req.body;
    
    const mockData = await mockUsersService.createMockUsers({ users, pets });

    res.send({
        status: "success",
        data: mockData,
    });
}

export default {
    getMockUsers,
    createMockUsers,
}