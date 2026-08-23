import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardHeader, CardContent, CardTitle, CardFooter } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Category } from '../features/contributions/types';
import { contributionsApi } from '../features/contributions/api';
import { useAuthStore } from '../features/auth/store';

const CATEGORIES: Category[] = ['Carpooling', 'Lending', 'Renting', 'Doubts', 'Mentoring', 'Other'];

export const CreatePost = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  
  const [category, setCategory] = useState<Category>('Carpooling');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Specific fields
  const [location, setLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [seatsAvailable, setSeatsAvailable] = useState('1');
  const [condition, setCondition] = useState('');
  const [duration, setDuration] = useState('');
  const [rentalPrice, setRentalPrice] = useState('');

  const createMutation = useMutation({
    mutationFn: contributionsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contributions'] });
      navigate('/feed');
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    createMutation.mutate({
      title,
      description,
      category,
      ownerId: user.id,
      location,
      destination,
      date,
      time,
      seatsAvailable: parseInt(seatsAvailable) || 0,
      condition,
      duration,
      rentalPrice
    });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Offer Help or Create Request</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Contribution Details</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="flex flex-col gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(c => (
                    <Button 
                      key={c} 
                      type="button"
                      variant={category === c ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setCategory(c)}
                    >
                      {c}
                    </Button>
                  ))}
                </div>
              </div>
              
              <Input 
                label="Title" 
                placeholder="e.g. Offering a ride to main campus"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
              
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium">Description</label>
                <textarea 
                  className="w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:border-primary-500"
                  rows={4}
                  placeholder="Provide more details..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  required
                />
              </div>

              {/* Dynamic Fields */}
              {category === 'Carpooling' && (
                <>
                  <div className="flex gap-4">
                    <Input label="From" value={location} onChange={e => setLocation(e.target.value)} required />
                    <Input label="To" value={destination} onChange={e => setDestination(e.target.value)} required />
                  </div>
                  <div className="flex gap-4">
                    <Input label="Date" type="date" value={date} onChange={e => setDate(e.target.value)} required />
                    <Input label="Time" type="time" value={time} onChange={e => setTime(e.target.value)} required />
                    <Input label="Seats" type="number" min="1" value={seatsAvailable} onChange={e => setSeatsAvailable(e.target.value)} required />
                  </div>
                </>
              )}

              {(category === 'Lending' || category === 'Renting') && (
                <>
                  <div className="flex gap-4">
                    <Input label="Item Condition" placeholder="e.g. Good, Like New" value={condition} onChange={e => setCondition(e.target.value)} required />
                    <Input label="Duration" placeholder="e.g. 2 weeks" value={duration} onChange={e => setDuration(e.target.value)} required />
                  </div>
                  {category === 'Renting' && (
                    <Input label="Rental Price (₹)" placeholder="e.g. 150 per week" value={rentalPrice} onChange={e => setRentalPrice(e.target.value)} required />
                  )}
                </>
              )}
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => navigate('/feed')}>Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? 'Creating...' : 'Create Post'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </AppLayout>
  );
};
