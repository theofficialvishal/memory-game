import { useEffect, useState } from "react";

export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]); // store card ids
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // 🔀 Fisher–Yates shuffle (correct & efficient)
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // ♻️ Initialize / Reset game
  const intializeGame = () => {
    const shuffled = shuffleArray(cardValues);

    const newCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(newCards);
    setFlippedCards([]);
    setMoves(0);
    setScore(0);
    setIsLocked(false);
  };

  useEffect(() => {
    intializeGame();
  }, []);

  // 🃏 Card click handler
  const handleCardClick = (clickedCard) => {
    if (
      clickedCard.isFlipped ||
      clickedCard.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    // Flip selected card
    setCards((prev) =>
      prev.map((card) =>
        card.id === clickedCard.id ? { ...card, isFlipped: true } : card,
      ),
    );

    const newFlipped = [...flippedCards, clickedCard.id];
    setFlippedCards(newFlipped);

    // If second card flipped → check match
    if (newFlipped.length === 2) {
      setIsLocked(true);
      setMoves((prev) => prev + 1);

      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = clickedCard;

      if (firstCard.value === secondCard.value) {
        // ✅ Match found
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, isMatched: true }
                : card,
            ),
          );
          setScore((prev) => prev + 1);
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // ❌ No match → flip back
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              newFlipped.includes(card.id)
                ? { ...card, isFlipped: false }
                : card,
            ),
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  // 🏆 Game complete check
  const isGameComplete = cards.length > 0 && cards.every((c) => c.isMatched);

  return {
    cards,
    moves,
    score,
    isGameComplete,
    intializeGame,
    handleCardClick,
  };
};
