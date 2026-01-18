interface Category {
  id: string;
  name: string;
  count?: number;
}

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`pill whitespace-nowrap ${
            activeCategory === category.id ? 'pill-active' : 'pill-default'
          }`}
        >
          {category.name}
          {category.count !== undefined && (
            <span className="ml-1.5 text-xs opacity-70">({category.count})</span>
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
