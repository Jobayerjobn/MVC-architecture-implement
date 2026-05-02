import mongoose from 'mongoose';
const {Schema, model} = mongoose;

const schema = new Schema({
    name: String,
    email: String,
    age: Number,
    password: String

}, {
    timestamps: true

});

const User = model('User', schema);

export default User;
