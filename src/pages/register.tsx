import React, { useState } from 'react';
import { NextPage } from 'next';
import { useDispatch } from 'react-redux';
import { register } from '../redux/actions/authActions';
import Layout from '../components/Layout';
import { Input, Button } from '../components/UI';

const RegisterPage: NextPage = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(register(email, password));
    } catch (err) {
      setError('Registration failed');
    }
  };

  return (
    <Layout title="Register">
      <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10">
        <h1 className="text-2xl font-semibold mb-4">Register</h1>
        {error && <p className="text-red-500">{error}</p>}
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit">Register</Button>
      </form>
    </Layout>
  );
};

export default RegisterPage;