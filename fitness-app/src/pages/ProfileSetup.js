import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import useAuth from '../components/useAuth';
import { useNavigate } from 'react-router-dom';

const ProfileSetup = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    fitnessGoal: 'Weight Loss',
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      setError("You must be logged in to set up a profile.");
      return;
    }

    try {
      // Use the user's UID as the document ID in the 'users' collection
      await setDoc(doc(db, 'users', user.uid), profile);
      navigate('/'); // Redirect to home page after profile setup
    } catch (error) {
      setError(error.message);
      console.error("Error creating profile:", error);
    }
  };

  return (
    <div>
      <h2>Set Up Your Profile</h2>
      <p>This information will help us create a personalized plan for you.</p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Age:
          <input type="number" name="age" value={profile.age} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Gender:
          <select name="gender" value={profile.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </label>
        <br />
        <label>
          Height (cm):
          <input type="number" name="height" value={profile.height} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Weight (kg):
          <input type="number" name="weight" value={profile.weight} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Fitness Goal:
          <select name="fitnessGoal" value={profile.fitnessGoal} onChange={handleChange} required>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="Endurance">Endurance</option>
            <option value="Flexibility">Flexibility</option>
            <option value="General Fitness">General Fitness</option>
          </select>
        </label>
        <br />
        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
};

export default ProfileSetup;
