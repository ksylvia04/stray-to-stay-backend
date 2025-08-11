import React from 'react';
import { Heart, Calendar } from 'lucide-react';
import { SuccessStory } from '../types';

interface SuccessStoriesProps {
  stories: SuccessStory[];
}

export const SuccessStories: React.FC<SuccessStoriesProps> = ({ stories }) => {
  const featuredStories = stories.filter(story => story.featured);
  const regularStories = stories.filter(story => !story.featured);

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Happy Tails Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Every adoption creates a beautiful story. Here are some of our favorite 
            happy endings that warm our hearts.
          </p>
        </div>

        {/* Featured Stories */}
        {featuredStories.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Heart className="h-6 w-6 text-red-500 mr-2" />
              Featured Stories
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredStories.map((story) => (
                <div
                  key={story.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative">
                      <img
                        src={story.images[0]}
                        alt={story.title}
                        className="w-full h-64 md:h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-gray-900 mb-3">
                        {story.title}
                      </h4>
                      <p className="text-gray-700 mb-4 line-clamp-4">
                        {story.story}
                      </p>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{new Date(story.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Stories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularStories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <img
                src={story.images[0]}
                alt={story.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {story.title}
                </h4>
                <p className="text-gray-700 mb-4 line-clamp-3">
                  {story.story}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{new Date(story.date).toLocaleDateString()}</span>
                  </div>
                  <button className="text-blue-500 hover:text-blue-600 font-medium">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Share Your Success Story
            </h3>
            <p className="text-gray-600 mb-6">
              Did you adopt a pet through our platform? We'd love to hear about your 
              journey and share your story to inspire others!
            </p>
            <button className="bg-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-600 transition-colors">
              Share Your Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};