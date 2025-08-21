const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const cors = require("cors");
const { supabase } = require("./connect");
const { response } = require("express");
const schedule = require('node-schedule');
app.use(cors());
app.use(express.json());

const weekday={
    sunday: 0,
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6
};

function getNextDay(date = new Date(), day) {
    const dateCopy = new Date(date.getTime());
  
    const next = new Date(
      dateCopy.setDate(
        dateCopy.getDate() + ((7 - dateCopy.getDay() + day) % 7 || 7),
      ),
    );
  
    return next;
  }

const pricePerMinute=2;
function getTime(dh, dm){
    let time="";
    if(dh<10){
        time = time + "0" + String(dh)+":";
    }
    else{
        time = time + String(dh)+":";
    }
    if(dm<10){
        time = time + "0" + String(dm)+":00";
    }
    else{
        time = time + String(dm)+":00";
    }
    return time;
}

// Add these routes BEFORE app.listen() in your index.js

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ 
        message: 'RailEase API is running',
        status: 'OK',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'RailEase Train Booking API'
    });
});

// Test endpoint to check database connection
app.get('/test-db', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('count')
            .limit(1);
        
        if (error) {
            throw error;
        }
        
        res.json({ 
            database: 'connected',
            timestamp: new Date().toISOString()
        });
    } catch (err) {
        res.status(500).json({ 
            database: 'error',
            error: err.message,
            timestamp: new Date().toISOString()
        });
    }
});
app.post("/register", async(req, res) => {
    try {
        req = req.body;
        console.log('Registration attempt:', req);   
        
        const insertData = { 
            firstname: req.fname.toLowerCase(),
            lastname: req.lname.toLowerCase(),
            email: req.email || req.Email,  // Handle both cases
            contactno: req.contactno || req.contactNo,  // Handle both cases
            password: req.Password || req.password  // Handle both cases
        };
        
        console.log('Insert data:', insertData);
        
        const { data: newUser, error } = await supabase
            .from('users')
            .insert([insertData]);
        
        if (error) {
            throw error;
        }
        
        res.json({created: true});
    } catch (err) {
        console.error('Registration error:', err);
        res.json({
            created: false, 
            error: err.message,
            code: err.code
        });
    }
});

app.post("/login", async(req, res) => {
    try {
        req = req.body;
        console.log(req);   
        
        const { data: users, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', req.email);  // Use lowercase 'email'
        
        if (error) {
            throw error;
        }
        
        if(!users || users.length === 0){
            res.json({success: false});
        }
        else{
            const user = users[0];
            if(user.password === req.Password){
                let obj = {
                    success: true,
                    userId: user.userid
                }
                res.json(obj);
            }
            else{
                res.json({success: false});
            }
        }
    } catch (err) {
        console.error('Login error:', err);
        res.json({success: false});
    }
});

app.post("/allTrains", async(req, res) =>{
    try {
        req=req.body;
        console.log(req);   
        
        const { data: allTrainsData, error } = await supabase
            .from('trains')
            .select('*');
        
        if (error) {
            throw error;
        }
        
        res.json({allTrainsData})
    } catch (err) {
        console.error('All trains error:', err);
        res.json({success: false});
    }
});

app.post("/allBookings", async(req, res) =>{
    try {
        req=req.body;
        console.log(req);   
        
        const { data: allBookingsData, error } = await supabase
            .from('tickets')
            .select('*');
        
        if (error) {
            throw error;
        }
        
        res.json({allBookingsData})
    } catch (err) {
        console.error('All bookings error:', err);
        res.json({success: false});
    }
});

app.post("/changePasswords", async(req, res) => {
    try {
        req = req.body;
        console.log(req);   
        
        const { data: users, error } = await supabase
            .from('users')  // lowercase table name
            .select('password')  // lowercase column name
            .eq('userid', req.userId);  // lowercase column name
        
        if (error) {
            throw error;
        }
        
        if(!users || users.length === 0){
            res.json({success: false});
        }
        else{
            const user = users[0];
            if(user.password === req.oldPassword){
                const { error: updateError } = await supabase
                    .from('users')  // lowercase table name
                    .update({ password: req.newPassword })  // lowercase column name
                    .eq('userid', req.userId);  // lowercase column name
                
                if (updateError) {
                    throw updateError;
                }
                
                res.json({success: true});
            }
            else{
                res.json({success: false});
            }
        }
    } catch (err) {
        console.log(err);
        res.json({success: false});
    }
});

app.post("/adminLogin", async(req, res) =>{
    try {
        req=req.body;
        console.log(req);   
        
        const { data: admins, error } = await supabase
            .from('admins')
            .select('*')
            .eq('adminEmail', req.Email);
        
        if (error) {
            throw error;
        }
        
        if(!admins || admins.length === 0){
            res.json({success: false});
        }
        else{
            const admin = admins[0];
            if(admin.password === req.Password){
                let obj={
                    success: true,
                    adminId: admin.adminid
                }
                res.json(obj);
            }
            else{
                res.json({success: false});
            }
        }
    } catch (err) {
        console.error('Admin login error:', err);
        res.json({success: false});
    }
});

app.post("/getTrains", async(req, res) =>{
    let trainDetails = [];
    try {
        req=req.body;
        console.log(req);
        
        // Using raw SQL query with Supabase
        const { data: trains, error } = await supabase.rpc('get_trains_between_stations', {
            departure_station: req.departure.toLowerCase(),
            arrival_station: req.arrival.toLowerCase(),
            travel_date: req.date
        });
        
        if (error) {
            // Fallback to manual query construction if RPC doesn't exist
            const { data: trainsData, error: trainsError } = await supabase
                .from('Routes')
                .select(`
                    TrainID,
                    RouteID,
                    CurrentStation,
                    CurrentDate,
                    TimefromStart
                `)
                .eq('CurrentDate', req.date);
            
            if (trainsError) {
                throw trainsError;
            }
            
            // Process the data manually (simplified version)
            // You might need to implement the complex join logic here
        }
        
        if (trains) {
            for(let i=0; i<trains.length; i++){
                const { data: currentTrainData, error: trainError } = await supabase
                    .from('Trains')
                    .select('*')
                    .eq('TrainID', trains[i].trainid);
                
                if (trainError) {
                    continue;
                }
                
                const currentTrain = currentTrainData[0];
                
                // Get remaining seats
                const { data: seatsData, error: seatsError } = await supabase
                    .from('Routes')
                    .select('RemainingSeats')
                    .eq('TrainID', trains[i].trainid)
                    .eq('RouteID', trains[i].routeid)
                    .gte('TimefromStart', trains[i].departuretime)
                    .lt('TimefromStart', trains[i].arrivaltime);
                
                let remainingSeats = 0;
                if (!seatsError && seatsData.length > 0) {
                    remainingSeats = Math.min(...seatsData.map(seat => seat.RemainingSeats));
                }
                
                let h=parseInt((currentTrain.StartTime).slice(0, 3)), m=parseInt((currentTrain.StartTime).slice(3,5));
                let dh=(h+Math.floor(trains[i].departuretime/60))%24, dm=(m+trains[i].departuretime%60)%60;
                dh+=Math.floor((m+trains[i].departuretime%60)/60);
                let departureTime = getTime(dh, dm);
                dh=(h+Math.floor(trains[i].arrivaltime/60))%24;
                dm=(m+trains[i].arrivaltime%60)%60;
                let arrivalTime = getTime(dh, dm);
                
                trainDetails.push({
                    trainid: parseInt(trains[i].trainid),
                    departure: trains[i].dept,
                    arrival: trains[i].arr,
                    departureDate: trains[i].departuredate,
                    arrivalDate: trains[i].arrivaldate,
                    durationHours: Math.floor(trains[i].duration/60),
                    durationMinutes: trains[i].duration%60,
                    price: trains[i].duration*pricePerMinute,
                    trainName: currentTrain.TrainName,
                    runsOn: currentTrain.RunsOn,
                    remainingSeats: remainingSeats,
                    arrivalTime: arrivalTime,
                    departureTime: departureTime,
                    routeId: parseInt(trains[i].routeid)
                })
            }
        }
        
        console.log(trainDetails);
        res.json(trainDetails);
    } catch (err) {
        console.error('Get trains error:', err);
        res.json(trainDetails);
    }
});

app.post("/getRoute", async(req, res) =>{
    let details = {
        flag : false
    };
    try {
        req=req.body;
        req.tID=parseInt(req.tID);   
        
        // Get route details
        const { data: routeData, error: routeError } = await supabase
            .from('Routes')
            .select('CurrentStation, TimefromStart')
            .eq('TrainID', req.tID)
            .order('TimefromStart', { ascending: true });
        
        if (routeError) {
            throw routeError;
        }
        
        // Get start station
        const { data: startStData, error: startError } = await supabase
            .from('Routes')
            .select('CurrentStation')
            .eq('TrainID', req.tID)
            .order('TimefromStart', { ascending: true })
            .limit(1);
        
        if (startError) {
            throw startError;
        }
        
        // Get end station
        const { data: endStData, error: endError } = await supabase
            .from('Routes')
            .select('CurrentStation')
            .eq('TrainID', req.tID)
            .order('TimefromStart', { ascending: false })
            .limit(1);
        
        if (endError) {
            throw endError;
        }
        
        // Get train details
        const { data: trainData, error: trainError } = await supabase
            .from('Trains')
            .select('*')
            .eq('TrainID', req.tID);
        
        if (trainError) {
            throw trainError;
        }
        
        const train = trainData[0];
        const startSt = startStData[0].CurrentStation;
        const endSt = endStData[0].CurrentStation;
        
        details = {
            trainId: req.tID,
            trainName: train.TrainName,
            startStation: startSt,
            destinationStation: endSt,
            runsOn: train.RunsOn,
            stations: [],
            flag: true
        }
        
        let h=parseInt((train.StartTime).slice(0, 3)), m=parseInt((train.StartTime).slice(3,5));
        for(let i=0;i<routeData.length;i++){
            let dh=(h+Math.floor(routeData[i].TimefromStart/60))%24, dm=(m+routeData[i].TimefromStart%60)%60;
            dh+=Math.floor((m+routeData[i].TimefromStart%60)/60);
            let arrivalTime = getTime(dh, dm);
            m+=10;
            dh=(h+Math.floor(routeData[i].TimefromStart/60))%24
            dm=(m+routeData[i].TimefromStart%60)%60;
            dh+=Math.floor((m+routeData[i].TimefromStart%60)/60);
            let departureTime = getTime(dh, dm);

            details.stations.push({
                stationName: routeData[i].CurrentStation,
                arrivalTime: arrivalTime,
                departureTime: departureTime
            })
        }
        
        console.log(details);
        res.json(details);
    } catch (err) {
        console.log(err);
        res.json(details);
    }
});

app.post("/deleteTrain", async(req, res) =>{
    try { 
        console.log(req.body);
        
        const { data: deletedTrain, error } = await supabase
            .from('Trains')
            .delete()
            .eq('TrainID', req.body.trainId)
            .select();
        
        if (error) {
            throw error;
        }
        
        if(!deletedTrain || deletedTrain.length === 0){
            res.json({created: false});  
        }
        else{
            res.json({created: true});  
        }
    } catch (err) {
        console.error('Delete train error:', err);
        res.json({created: false});
    }
});

app.post("/deleteTicket", async(req, res) =>{
    try {
        console.log(req.body);  
        
        const { error } = await supabase
            .from('Tickets')
            .delete()
            .eq('TicketID', req.body.ticketId);
        
        if (error) {
            throw error;
        }
        
        res.json({created: true});
    } catch (err) {
        console.error('Delete ticket error:', err);
        res.json({created: false});
    }
});

app.post("/getBookings", async(req, res) =>{
    req=req.body;
    console.log(req);
    let obj = [];
    try {  
        const { data: tickets, error } = await supabase
            .from('Tickets')
            .select('*')
            .eq('UserID', req.id);
        
        if (error) {
            throw error;
        }
        
        for(let i=0; i<tickets.length; i++){
            const { data: trainData, error: trainError } = await supabase
                .from('Trains')
                .select('TrainName, RunsOn, StartTime')
                .eq('TrainID', tickets[i].TrainID);
            
            if (trainError) {
                continue;
            }
            
            const train = trainData[0];
            
            // Get station details (you might need to create a database function for this complex query)
            const { data: stationDetailsData, error: stationError } = await supabase
                .from('Routes')
                .select('CurrentDate, TimefromStart')
                .eq('CurrentStation', tickets[i].SourceStation)
                .eq('RouteID', tickets[i].RouteID)
                .single();
            
            if (stationError) {
                continue;
            }
            
            const { data: arrivalDetailsData, error: arrivalError } = await supabase
                .from('Routes')
                .select('CurrentDate, TimefromStart')
                .eq('CurrentStation', tickets[i].DestinationStation)
                .eq('RouteID', tickets[i].RouteID)
                .single();
            
            if (arrivalError) {
                continue;
            }
            
            const stationDetails = {
                departuredate: stationDetailsData.CurrentDate,
                arrivaldate: arrivalDetailsData.CurrentDate,
                duration: arrivalDetailsData.TimefromStart - stationDetailsData.TimefromStart,
                departuretime: stationDetailsData.TimefromStart,
                arrivaltime: arrivalDetailsData.TimefromStart
            };
            
            let h=parseInt((train.StartTime).slice(0, 3)), m=parseInt((train.StartTime).slice(3,5));
            let dh=(h+Math.floor(stationDetails.departuretime/60))%24, dm=(m+stationDetails.departuretime%60)%60;
            dh+=Math.floor((m+stationDetails.departuretime%60)/60);
            let departureTime = getTime(dh, dm);
            dh=(h+Math.floor(stationDetails.arrivaltime/60))%24;
            dm=(m+stationDetails.arrivaltime%60)%60;
            let arrivalTime = getTime(dh, dm);
            
            obj.push({
                trainName: train.TrainName,
                trainId: tickets[i].TrainID,
                noOfPassengers: tickets[i].NoOfPassenger,
                departureStation: tickets[i].SourceStation,
                departureTime: departureTime,
                departureDate: stationDetails.departuredate,
                durationHours: Math.floor(stationDetails.duration/60),
                durationMinutes: stationDetails.duration%60,
                runsOn: train.RunsOn,
                arrivalStation: tickets[i].DestinationStation,
                arrivalTime: arrivalTime,
                arrivalDate: stationDetails.arrivaldate,
                ticketId: tickets[i].TicketID
            })
        }
        
        console.log(obj);
        res.json(obj);
    } catch (err) {
        console.error('Get bookings error:', err);
        res.json(obj);
    }
});

app.post("/bookTicket", async(req, res) =>{
    try {
        req=req.body;
        console.log(req.passengers);  
        
        const { data: newTicket, error } = await supabase
            .from('Tickets')
            .insert([{
                UserID: req.userId,
                RouteID: req.routeId,
                TrainID: req.trainId,
                SourceStation: req.sourceStation.toLowerCase(),
                DestinationStation: req.destinationStation.toLowerCase(),
                Price: req.price,
                Email: req.Email,
                contactno: req.contactno,
                NoOfPassenger: req.passengers.length
            }])
            .select()
            .single();
        
        if (error) {
            throw error;
        }
        
        const ticketId = newTicket.TicketID;
        
        // Insert passengers
        const passengersData = req.passengers.map(passenger => ({
            TicketID: ticketId,
            Name: passenger.name.toLowerCase(),
            Age: passenger.age,
            Gender: passenger.gender
        }));
        
        const { error: passengersError } = await supabase
            .from('Passengers')
            .insert(passengersData);
        
        if (passengersError) {
            throw passengersError;
        }
        
        // Update remaining seats - this might need to be done with a database function for complex updates
        const { error: updateError } = await supabase.rpc('update_remaining_seats', {
            passenger_count: req.passengers.length,
            source_station: req.sourceStation.toLowerCase(),
            dest_station: req.destinationStation.toLowerCase(),
            route_id: req.routeId,
            train_id: req.trainId
        });
        
        if (updateError) {
            console.error('Update seats error:', updateError);
            // You might want to handle this differently or create a manual update
        }
        
        res.json({created: true});
    } catch (err) {
        console.error('Book ticket error:', err);
        res.json({created: false});
    }
});

app.post("/addTrain", async(req, res) =>{
    req=req.body;
    console.log(req.runson);
    console.log(weekday[req.runson]);
    let d1=getNextDay(new Date(), weekday[req.runson]), d2=getNextDay(d1, weekday[req.runson]);
    try {
        console.log(req);
        
        // Get max route ID
        const { data: maxRouteData, error: maxRouteError } = await supabase
            .from('Routes')
            .select('RouteID')
            .order('RouteID', { ascending: false })
            .limit(1);
        
        let maxRouteId = 0;
        if (!maxRouteError && maxRouteData.length > 0) {
            maxRouteId = maxRouteData[0].RouteID;
        }
        
        // Insert new train
        const { data: newTrain, error: trainError } = await supabase
            .from('Trains')
            .insert([{
                TrainName: req.trainName.toLowerCase(),
                RunsOn: req.runson.toLowerCase(),
                TotalSeats: req.totalseats,
                StartTime: req.starttime
            }])
            .select()
            .single();
        
        if (trainError) {
            throw trainError;
        }
        
        // Insert routes for first day
        const routesData1 = req.routes.map(route => ({
            TrainID: newTrain.TrainID,
            CurrentStation: route.station.toLowerCase(),
            RemainingSeats: req.totalseats,
            TimefromStart: route.timeFromStart,
            CurrentDate: d1.toISOString().split('T')[0],
            RouteID: maxRouteId + 1
        }));
        
        const { error: routes1Error } = await supabase
            .from('Routes')
            .insert(routesData1);
        
        if (routes1Error) {
            throw routes1Error;
        }
        
        // Insert routes for second day
        const routesData2 = req.routes.map(route => ({
            TrainID: newTrain.TrainID,
            CurrentStation: route.station.toLowerCase(),
            RemainingSeats: req.totalseats,
            TimefromStart: route.timeFromStart,
            CurrentDate: d2.toISOString().split('T')[0],
            RouteID: maxRouteId + 2
        }));
        
        const { error: routes2Error } = await supabase
            .from('Routes')
            .insert(routesData2);
        
        if (routes2Error) {
            throw routes2Error;
        }
        
        res.json({success: true});
    } catch (err) {
        console.log(err);
        res.json({success: false});
    }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("server has started ");
});