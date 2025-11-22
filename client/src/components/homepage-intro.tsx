import HeroTextV2 from "@/components/HeroTextV2";

export default function HomepageIntro() {
  const handleSearchClick = () => {
    // Scroll to search bar or focus it
    const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800" data-testid="section-homepage-intro">
      <div className="py-12 sm:py-16 lg:py-20">
        <HeroTextV2 
          onSearchClick={handleSearchClick}
        />
      </div>
    </section>
  );
}
