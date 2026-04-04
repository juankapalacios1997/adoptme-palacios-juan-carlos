const getMockPets = (mockPetsService) => async(req, res) => {
    const { totalPets } = req.body;
    console.log(totalPets);
    
    const mockUsers = await mockPetsService.getMockPets({ totalPets });

    res.send({
        status: "success",
        data: mockUsers,
    });
}

export default {
    getMockPets,
}