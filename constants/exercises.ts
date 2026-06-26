import { Exercise } from '../types';

export const EXERCISE_DB: Record<string, Exercise[]> = {
  hard: [
    { name: 'Burpees', emoji: '💥', description: 'Drop, kick, jump, clap!' },
    { name: 'Push-ups', emoji: '💪', description: 'Chest to floor, push up.' },
    { name: 'Plank Hold', emoji: '🧘', description: 'Hold straight as a board.' },
    { name: 'Jump Squats', emoji: '🦵', description: 'Squat down, explode up!' },
    { name: 'Mountain Climbers', emoji: '🏔️', description: 'Run in place in plank.' },
    { name: 'Diamond Push-ups', emoji: '🔷', description: 'Hands together, chest focus.' },
    { name: 'Lunges (Alternating)', emoji: '🚶', description: 'Step forward, dip down.' },
    { name: 'Tricep Dips', emoji: '🪑', description: 'Use a chair or floor.' },
    { name: 'Squat Holds', emoji: '🏋️', description: 'Hold the squat position.' },
    { name: 'High Knees', emoji: '🏃', description: 'Run in place, knees high!' },
  ],
  lazy: [
    { name: 'Wall Push-ups', emoji: '🧱', description: 'Push against a wall.' },
    { name: 'Knee Push-ups', emoji: '🦵', description: 'Easier on the knees.' },
    { name: 'Standing Squats', emoji: '🧍', description: 'Sit back, stand up.' },
    { name: 'Glute Bridges', emoji: '🍑', description: 'Hips up, squeeze.' },
    { name: 'Step Back Lunges', emoji: '🚶‍♂️', description: 'Step back, dip down.' },
    { name: 'Side Leg Raises', emoji: '🦵', description: 'Lift leg to the side.' },
    { name: 'Bird Dogs', emoji: '🐕', description: 'Extend opposite arm & leg.' },
    { name: 'Dead Bug', emoji: '🐛', description: 'Opposite limbs extended.' },
    { name: 'Arm Circles', emoji: '🔄', description: 'Small circles forward & back.' },
    { name: 'Seated Torso Twists', emoji: '🪑', description: 'Twist side to side.' },
  ]
};