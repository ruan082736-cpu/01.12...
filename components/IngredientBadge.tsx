
import React from 'react';

interface IngredientBadgeProps {
  name: string;
  onRemove: (name: string) => void;
}

const IngredientBadge: React.FC<IngredientBadgeProps> = ({ name, onRemove }) => {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800 transition-all hover:bg-orange-200">
      {name}
      <button
        type="button"
        onClick={() => onRemove(name)}
        className="ml-2 inline-flex items-center p-0.5 rounded-full text-orange-400 hover:bg-orange-300 hover:text-orange-900 focus:outline-none"
      >
        <i className="fa-solid fa-xmark"></i>
      </button>
    </span>
  );
};

export default IngredientBadge;
