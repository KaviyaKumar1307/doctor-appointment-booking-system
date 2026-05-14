import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import appointmentModel from '../models/appointmentModel.js'
import doctorModel from '../models/doctorModel.js'
import { doctors } from '../data/doctors.js'



// ================= REGISTER =================
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.json({ success: false, message: "Missing Details" })
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Enter valid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password too short" })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await userModel.create({
            name,
            email,
            password: hashedPassword
        })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        res.json({ success: true, token })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// ================= LOGIN =================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json({ success: false, message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        res.json({ success: true, token })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// ================= GET PROFILE =================
const getProfile = async (req, res) => {
    try {
        const userData = await userModel.findById(req.userId).select('-password')

        res.json({ success: true, userData })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// ================= UPDATE PROFILE =================
const updateProfile = async (req, res) => {
    try {
        const { userId, name, phone, address, dob, gender } = req.body

        let imageValue = ""
        if (gender === "Male") imageValue = "male"
        if (gender === "Female") imageValue = "female"

        await userModel.findByIdAndUpdate(userId, {
            name,
            phone,
            address: JSON.parse(address),
            dob,
            gender,
            image: imageValue
        })

        res.json({ success: true, message: "Profile Updated" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// ================= BOOK APPOINTMENT =================
const bookAppointment = async (req, res) => {
    try {
        console.log("BOOK APPOINTMENT HIT")
        console.log("BODY:", req.body)
        console.log("USER ID:", req.userId)

        const { docId, slotDate, slotTime } = req.body
        const userId=req.userId
        if(!docId||!slotDate||!slotTime){
            return res.json({success:false,message:"Missing booking details"})
        }

        // ✅ GET DOCTOR FROM LOCAL DATA
        const docData = doctors.find(doc=>doc._id===docId)

        if (!docData) {
            return res.json({ success: false, message: "Doctor not found" })
        }

        const userData = await userModel.findById(userId).select('-password')

        const appointmentData = {
            userId,
            docId,
            userData,
            docData,
            amount: docData.fees,
            slotTime,
            slotDate,
            date: Date.now(),
            cancelled: false,
            payment: false
        }

        const newAppointment = new appointmentModel(appointmentData)
        await newAppointment.save()

        res.json({ success: true, message: "Appointment Booked" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// ================= GET USER APPOINTMENTS =================
const listAppointment = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({ userId: req.userId,cancelled:false })

        res.json({ success: true, appointments })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// ================= CANCEL APPOINTMENT =================
const cancelAppointment = async (req, res) => {
    try {
        const { appointmentId } = req.body

        await appointmentModel.findByIdAndUpdate(appointmentId, {
            cancelled: true
        })

        res.json({ success: true, message: "Appointment Cancelled" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}
const makePayment = async (req, res) => {
    try {
        const { appointmentId } = req.body

        await appointmentModel.findByIdAndUpdate(appointmentId, {
            payment: true
        })

        res.json({ success: true, message: "Payment Successful" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


export {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    bookAppointment,
    listAppointment,
    cancelAppointment,
    makePayment
}