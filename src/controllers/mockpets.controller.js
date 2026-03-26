const getMockPets = (mockPetsService) => async(req, res) => {
    const { totalPets } = req.body;
    
    const mockUsers = await mockPetsService.getMockPets({ totalPets });

    res.send({
        status: "success",
        data: mockUsers,
    });
}

export default {
    getMockPets,
}