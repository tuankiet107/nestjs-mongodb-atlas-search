import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User } from './user.schema';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async seed(count = 100) {
    const firstNames = [
      'Peter',
      'Tony',
      'Bruce',
      'Steve',
      'Natasha',
      'Clark',
      'Diana',
    ];
    const lastNames = [
      'Parker',
      'Stark',
      'Banner',
      'Rogers',
      'Romanoff',
      'Kent',
      'Prince',
    ];
    const occupations = [
      'Photographer',
      'Engineer',
      'Developer',
      'Designer',
      'Manager',
      'Scientist',
      'Agent',
    ];
    const cities = [
      'New York',
      'Los Angeles',
      'Chicago',
      'Seattle',
      'Miami',
      'Boston',
      'San Francisco',
      'Austin',
      'Denver',
      'Atlanta',
    ];

    const users = Array.from({ length: count }).map(() => ({
      name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      age: Math.floor(Math.random() * 30) + 18,
      occupation: occupations[Math.floor(Math.random() * occupations.length)],
      city: cities[Math.floor(Math.random() * cities.length)],
    }));

    return this.userModel.insertMany(users);
  }
  async search(keyword: string) {
    return this.userModel.aggregate([
      {
        $search: {
          index: 'user_search',
          text: {
            query: keyword,
            path: ['name', 'occupation', 'city'],
            fuzzy: {
              maxEdits: 1,
            },
          },
        },
      },
      {
        $project: {
          name: 1,
          age: 1,
          occupation: 1,
          city: 1,
          score: { $meta: 'searchScore' },
        },
      },
    ]);
  }
}
