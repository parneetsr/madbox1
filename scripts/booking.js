/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?
const FULL_DAY_COST = 40;
const HALF_DAY_COST = 20;

let selectedDays = [];
let currentRate = 'half';

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!
P(()=>{
    P('.day-selector li').on('click', function () {
      const dayId = P(this).attr('id');
    P(this).toggleClass('clicked');

    if (P(this).hasClass('clicked')) {
      selectedDays.push(dayId);
    } else {
      selectedDays = selectedDays.filter(d => d !== dayId);
    }  
  }) 
});
  


/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.
P('#clear-button').on('click', () => {
    P('.day-selector li').removeClass('clicked');
    selectedDays = [];

    switchRate('half');
    updateTotalCost(0);
  });


/********* change rate *********/
const changeRate = rate => {
  currentRate = rate;

  rate === 'full'
    ? (P('#full').addClass('clicked'), P('#half').removeClass('clicked'))
    : (P('#half').addClass('clicked'), P('#full').removeClass('clicked'));

  calculateTotal();
};

// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

P('#half').on('click', function () {
    if (currentRate !== 'half') {
      changeRate('half');
    }
  });

 

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

P('#full').on('click', function () {
    if (currentRate !== 'full') {
      changeRate('full');
    }
  });


/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
const updateTotalCost = amount => {
  P('#calculated-cost').text(`P${amount}`);
};

const calculateTotal = () => {
  const rateValue = currentRate === 'full' ? FULL_DAY_COST : HALF_DAY_COST;
  const total = selectedDays.length * rateValue;
  updateTotalCost(total);
};

