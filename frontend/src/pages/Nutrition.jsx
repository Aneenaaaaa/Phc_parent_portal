import React from "react";
import "../styles/Nutrition.css";

const Nutrition = () => {
  return (
    <div className="nutrition-container">

      {/* HEADER */}
      <h2>Nutrition Plan</h2>
      <p className="subtitle">
        Age-appropriate feeding guidelines for Baby Aarav (5 months old)
      </p>

      {/* AGE CARD */}
      <div className="age-card">
        <div>
          <h3>Current Age Group: 0-6 Months</h3>
          <p>Primary nutrition: Exclusive Breastfeeding</p>
          <span>⏰ Transitioning to complementary foods in 2-3 weeks (at 6 months)</span>
        </div>

        <div className="bottle">🍼</div>
      </div>

      {/* DAILY FOODS */}
      <div className="food-section">
        <h3>🍏 Daily Recommended Foods</h3>

        <div className="food-grid">

          <div className="food-card">
            <h4>🍼 Breast Milk / Formula</h4>
            <ul>
              <li>Exclusive breastfeeding recommended</li>
              <li>Feed on demand (8-12 times per day)</li>
              <li>Formula: 150-200ml per kg per day if not breastfeeding</li>
            </ul>
          </div>

          <div className="food-card">
            <h4>🥣 Complementary Foods (From 6 months)</h4>
            <ul>
              <li>Start with single-ingredient purées</li>
              <li>Rice cereal, mashed banana, sweet potato</li>
              <li>Gradually introduce variety</li>
            </ul>
          </div>

          <div className="food-card">
            <h4>🥚 Protein Sources</h4>
            <ul>
              <li>Dal (lentil purée)</li>
              <li>Well-cooked mashed chicken</li>
              <li>Mashed eggs (after 8 months)</li>
            </ul>
          </div>

          <div className="food-card">
            <h4>🥕 Fruits & Vegetables</h4>
            <ul>
              <li>Mashed apple, banana, papaya</li>
              <li>Steamed carrot, pumpkin, beans</li>
              <li>Introduce one new food every 3 days</li>
            </ul>
          </div>

        </div>
      </div>

      {/* SUPPLEMENTS */}
      <div className="supplement-section">
        <h3>💧 Vitamin Supplements</h3>

        <div className="supplement active">
          <b>Vitamin D Drops</b> <span className="badge green">Active</span>
          <p>Dosage: 400 IU daily</p>
          <p>Timing: Morning with milk</p>
        </div>

        <div className="supplement active">
          <b>Iron Drops</b> <span className="badge green">Active</span>
          <p>Dosage: 1 ml daily</p>
          <p>Timing: Evening before meal</p>
        </div>

        <div className="supplement">
          <b>Vitamin A (Prophylaxis)</b> <span className="badge gray">Upcoming</span>
          <p>Dosage: Given at 9 months</p>
          <p>Timing: At PHC visit</p>
        </div>

        <div className="warning">
          ⚠ Always consult your pediatrician before starting any supplements.
        </div>
      </div>

      {/* FEEDING TABLE */}
      <div className="table-section">
        <h3>Age-wise Feeding Chart</h3>

        <table>
          <thead>
            <tr>
              <th>Age</th>
              <th>Food Type</th>
              <th>Frequency</th>
              <th>Quantity</th>
              <th>Tips</th>
            </tr>
          </thead>

          <tbody>
            <tr className="highlight">
              <td><span className="age-badge">0-6 months</span></td>
              <td>Exclusive Breastfeeding</td>
              <td>On demand (8-12 times)</td>
              <td>As much as baby wants</td>
              <td>No water, juice, or other foods needed</td>
            </tr>

            <tr>
              <td>6-7 months</td>
              <td>Breast milk + Complementary foods</td>
              <td>2-3 meals + snacks</td>
              <td>2-3 tablespoons</td>
              <td>Start with thin purées</td>
            </tr>

            <tr>
              <td>7-8 months</td>
              <td>Breast milk + Mashed foods</td>
              <td>3 meals + snacks</td>
              <td>3-4 tablespoons</td>
              <td>Encourage self-feeding</td>
            </tr>

          </tbody>
        </table>
      </div>

      {/* GUIDELINES */}
      <div className="guidelines">
        <h3>📌 Important Feeding Guidelines</h3>
        <ul>
          <li><b>Hygiene:</b> Wash hands before feeding</li>
          <li><b>Temperature:</b> Food should be lukewarm</li>
          <li><b>Allergies:</b> Introduce one food at a time</li>
          <li><b>Texture:</b> Start smooth, increase thickness</li>
          <li><b>Avoid:</b> Honey, cow's milk, added sugar</li>
        </ul>
      </div>

    </div>
  );
};

export default Nutrition;
