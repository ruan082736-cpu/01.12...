
import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow flex flex-col h-full">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/${recipe.id}/600/400`} 
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-600 shadow-sm">
          <i className="fa-regular fa-clock mr-1"></i> {recipe.prepTime}
        </div>
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>
        
        <div className="mb-4">
          <h4 className="text-sm font-bold text-gray-700 mb-2 flex items-center">
            <i className="fa-solid fa-list-ul mr-2 text-orange-500"></i> 필요 재료
          </h4>
          <div className="flex flex-wrap gap-1">
            {recipe.ingredients.map((ing, idx) => (
              <span key={idx} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                {ing}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto">
          <h4 className="text-sm font-bold text-gray-700 mb-2 flex items-center">
            <i className="fa-solid fa-utensils mr-2 text-orange-500"></i> 조리법
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {recipe.instructions.slice(0, 3).map((step, idx) => (
              <li key={idx} className="flex items-start">
                <span className="font-bold mr-2 text-orange-400">{idx + 1}.</span>
                <span className="line-clamp-1">{step}</span>
              </li>
            ))}
            {recipe.instructions.length > 3 && (
              <li className="text-xs text-gray-400 pl-5">외 {recipe.instructions.length - 3}단계 더...</li>
            )}
          </ul>
        </div>
      </div>
      
      <button className="w-full py-4 bg-orange-50 text-orange-600 font-bold text-sm hover:bg-orange-500 hover:text-white transition-colors border-t border-orange-100">
        레시피 상세보기
      </button>
    </div>
  );
};

export default RecipeCard;
