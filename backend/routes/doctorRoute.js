import express from 'express'
import doctorModel from '../models/doctorModel.js'

const doctorRouter = express.Router()

// GET all doctors
doctorRouter.get('/list', async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select('-password')
        res.json({ success: true, doctors })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
})

export default doctorRouter