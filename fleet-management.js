//Scenario
//You’ve been hired to help a logistics company build a system to manage its fleet of
//vehicles. The system should be able to:
//-------------------------------------------------------------
//1. Create individual vehicles with properties like type, make, model, year, and
//mileage.
//2. Add a method to update the mileage of a vehicle when it is used.
//3. Add a method to display the details of the vehicle in a user-friendly format.
//4. Instantiate multiple vehicles from the class and test your methods.
//-------------------------------------------------------------
//Tasks
//-------------------------------------------------------------
//1. Define the Vehicle Class:
//○ The constructor should include properties: type, make, model, year,
//and mileage.
//○ Use default values for mileage (e.g., 0).
//-------------------------------------------------------------
//2. Add Methods:
//○ drive(distance): Increases the vehicle’s mileage by the given
//distance (in kilometers or miles).
//○ getDetails(): Returns a formatted string describing the vehicle’s
//details.
//-------------------------------------------------------------
//3. Create and Use Vehicle Objects:
//○ Instantiate at least three vehicle objects with different properties (e.g.,
//a car, a truck, and a motorcycle).
//○ Use the drive method to simulate trips and update mileage.
//○ Use the getDetails method to print each vehicle’s updated
//information.
//-------------------------------------------------------------

//Task 1: Define the vehicle class with default mileage
class Vehicle {
    constructor(type, make, model, year, mileage=0){
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

//Task 2: Adding a method to increase vehicles mileage and a method to get vehicle details
    drive(distance){
        this.mileage += distance;
    }

    getDetails(){
        return `This ${this.type} is a ${this.year} ${this.make} ${this.model} with ${this.mileage} miles on it.`;
    }
}

    //Task 3: Creating vehicle objects and test the methods
    //creating three vehicle objects
    let car = new Vehicle(`Car`, `Honda`, `Accord`, 2024, 18000);
    let truck = new Vehicle(`Truck`, `Ford`, `F-250`, 2023, 40000);
    let jeep = new Vehicle(`Jeep`, `Jeep`, `Rubicon`, 2025, 8000);
    //creating three trips to update mileage
    car.drive(200);
    truck.drive(1500);
    jeep.drive(50);
    //printing updated vehicle information
    console.log(car.getDetails());
    console.log(truck.getDetails());
    console.log(jeep.getDetails());

