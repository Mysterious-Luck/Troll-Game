/* Javascript Battle Game Project */

// Add an event handler to the button element
document.getElementById("button").onclick = startBattle;

// Definition of the startBattle() function which begins the game
function startBattle() {
	// Clear out any old messages in the document from previous games
	document.getElementById("victory").textContent = "";
	document.getElementById("defeat").textContent = "";

	//First prompt for the user input stored in a variable
	let action = window.prompt("You're walking through the forest and a troll suddenly appears!\n\nDo you FIGHT the troll?\n\nDo you RUN from the troll?\n\nWill you BRIBE the troll?\n\nPlease enter your choice below:").toUpperCase();

	// Logic to handle player's choice
	if(action === "FIGHT") {
		fightBattle();
	} else if(action === "RUN"){ 
		runBattle();
	} else if(action === "BRIBE") {
		bribeBattle();
	} else {
		window.alert("You entered: " + action + ". It is an invalid choice, please try again!");
		startBattle();
	}
} //end of startBattle()

function fightBattle() {
	let skill = window.prompt("Are you a skilled fighter? (YES or NO)").toUpperCase();
	let strong = window.prompt("Do you think you are stronger than a troll? (YES or NO)").toUpperCase();

	//Logic that analyzes responses and creates outcomes
	if(skill ==="YES" || strong === "YES") {
		document.getElementById("victory").innerHTML = "Greater strength or skill has won the day!<br/>You have survived!";
		document.getElementById("win").play();
		document.getElementById("button").textContent = "Try Again?";
		} else {
			document.getElementById("defeat").innerHTML = "You have been defeated...";
		document.getElementById("lose").play();
		document.getElementById("button").textContent = "Try Again?";

	}
} //end of fightBattle()

function runBattle() {
	let fast = window.prompt("Are you fast? (YES or NO)").toUpperCase();

	if(fast === "YES") {
		document.getElementById("victory").innerHTML = "Your speed has saved you!<br/>But, can you live with your cowardice?";
		document.getElementById("win").play();
		document.getElementById("button").textContent = "Try Again?";
	} else {
		document.getElementById("defeat").innerHTML = " Slower than a troll?<br/>You got flattened...";
		document.getElementById("lose").play();
		document.getElementById("button").textContent = "Try Again?";
	}
}// end of runBattle()

function bribeBattle() {
	let money = window.prompt("You have to pay the troll-toll!\nDo you have any money (YES or NO)").toUpperCase();

	if(money === "YES") {
		//User said YES, now ask the amount
		let amount = window.prompt("How much money do you have?\n Please enter a NUMERIC VALUE!")
		//NESTED IF statement to check that amount
		if(amount > 65) {
			document.getElementById("victory").innerHTML = "Great Job! The Troll is happy!<br/>You may pass!";
			document.getElementById("win").play();
			document.getElementById("button").textContent = "Try Again?";
		} else {
			document.getElementById("defeat").innerHTML = "It wasn't enough<br/>Your fate has been sealed...";
			document.getElementById("lose").play();
			document.getElementById("button").textContent = "Try Again?";
		}
		
	} else {
		document.getElementById("defeat").innerHTML = "You forgot your wallet...<br/>You got pummeled! ";
		document.getElementById("lose").play();
		document.getElementById("button").textContent = "Try Again?";
	}
	
} //end of bribeBattle()