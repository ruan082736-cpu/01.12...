
import React, { useState, useCallback } from 'react';
import { MealTime, Recipe } from './types';
import { generateRecipes } from './services/geminiService';
import IngredientBadge from './components/IngredientBadge';
import RecipeCard from './components/RecipeCard';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [mealTime, setMealTime] = useState<MealTime>(MealTime.LUNCH);
  const [loading, setLoading] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAddIngredient = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients(prev => [...prev, trimmed]);
      setInputValue('');
    }
  };

  const removeIngredient = (name: string) => {
    setIngredients(prev => prev.filter(i => i !== name));
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) {
      setError("냉장고에 있는 재료를 하나 이상 입력해주세요!");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await generateRecipes(ingredients, mealTime);
      setRecipes(data.recipes);
    } catch (err) {
      setError("AI 셰프가 바쁜가 봐요. 잠시 후 다시 시도해주세요.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-200">
              <i className="fa-solid fa-refrigerator text-xl"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">
              나의 <span className="text-orange-500">냉장고</span> 셰프
            </h1>
          </div>
          <div className="hidden sm:block text-sm text-gray-500">
            남은 식재료로 만드는 근사한 한 끼
          </div>
        </div>
      </header>

      {/* Hero / Input Section */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <i className="fa-solid fa-carrot mr-2 text-orange-500"></i> 냉장고 재료 추가
              </h2>
              
              <form onSubmit={handleAddIngredient} className="relative mb-4">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="예: 계란, 두부, 양파..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 w-8 h-8 bg-orange-500 text-white rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </form>

              <div className="flex flex-wrap gap-2 min-h-[40px]">
                {ingredients.length === 0 ? (
                  <p className="text-gray-400 text-sm italic">추가된 재료가 없습니다.</p>
                ) : (
                  ingredients.map(ing => (
                    <IngredientBadge key={ing} name={ing} onRemove={removeIngredient} />
                  ))
                )}
              </div>
            </section>

            <section className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <i className="fa-solid fa-clock mr-2 text-orange-500"></i> 식사 시간 선택
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(MealTime).map(time => (
                  <button
                    key={time}
                    onClick={() => setMealTime(time)}
                    className={`py-3 rounded-xl text-sm font-bold transition-all ${
                      mealTime === time 
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-100' 
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </section>

            <button
              onClick={handleSearch}
              disabled={loading || ingredients.length === 0}
              className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center space-x-2 ${
                loading || ingredients.length === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:shadow-orange-200 active:scale-[0.98]'
              }`}
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin"></i>
                  <span>셰프가 요리 생각중...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  <span>레시피 제안받기</span>
                </>
              )}
            </button>
            
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center">
                <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
              </div>
            )}
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-8">
            {recipes.length > 0 ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-800">
                    AI가 추천하는 <span className="text-orange-500">{mealTime}</span> 메뉴
                  </h2>
                  <span className="text-sm text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">
                    3가지 제안됨
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recipes.map(recipe => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              </div>
            ) : !loading ? (
              <div className="h-full flex flex-col items-center justify-center py-20 bg-gray-50/50 rounded-3xl border-2 border-dashed border-gray-200">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-300">
                  <i className="fa-solid fa-utensils text-4xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-600 mb-2">무엇을 먹어볼까요?</h3>
                <p className="text-gray-400 max-w-xs text-center">
                  왼쪽에서 재료와 시간을 입력하고 <br/> '레시피 제안받기'를 눌러보세요.
                </p>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-20">
                <div className="relative w-32 h-32 mb-8">
                  <div className="absolute inset-0 border-4 border-orange-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fa-solid fa-hat-chef text-4xl text-orange-500 animate-bounce"></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">최적의 레시피를 조합하는 중입니다...</h3>
                <p className="text-gray-500">잠시만 기다려주세요!</p>
                <div className="mt-8 space-y-2 w-full max-w-md">
                   <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                     <div className="h-full bg-orange-400 animate-[loading_2s_ease-in-out_infinite]" style={{width: '30%'}}></div>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 나의 냉장고 셰프 - Powered by Gemini AI
          </p>
        </div>
      </footer>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); width: 30%; }
          50% { width: 60%; }
          100% { transform: translateX(400%); width: 30%; }
        }
      `}</style>
    </div>
  );
};

export default App;
