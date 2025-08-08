
        let skyimage=(data)=>
        {
            switch(data.weather[0].main){
                case 'Clear':
                    document.body.style.backgroundImage="url('https://tse3.mm.bing.net/th/id/OIP.f1yE0YDzs_kypk7YVT-eEgHaFj?pid=Api&P=0&h=180')";
                    break;
                case 'Clouds':
                    document.body.style.backgroundImage="url('http://getwallpapers.com/wallpaper/full/d/f/e/16878.jpg')";
                    break;
                case 'Rain':
                    document.body.style.backgroundImage="url('https://tse2.mm.bing.net/th/id/OIP.bG7ixODOSAkFz1yd4cjJ6gHaEK?pid=Api&P=0&h=180')";
                    break;
                case 'Drizzle':
                    document.body.style.backgroundImage="url('https://tse2.mm.bing.net/th/id/OIP.bG7ixODOSAkFz1yd4cjJ6gHaEK?pid=Api&P=0&h=180')";
                    break;
                case 'Mist':
                    document.body.style.backgroundImage="url('https://tse3.mm.bing.net/th/id/OIP.ew7gUuZzcL1JCtwE6_v_XAHaE8?pid=Api&P=0&h=180')";
                    break;
                case 'Thunderstorm':
                    document.body.style.backgroundImage="url('https://tse1.mm.bing.net/th/id/OIP.KouQGvxdspaSX0wN56FGewHaEK?pid=Api&P=0&h=180')";
                    break;
                case 'Snow':
                    document.body.style.backgroundImage="url('https://tse4.mm.bing.net/th/id/OIP.Kf3tquGbQxzg88CKJ_XR_AHaEo?pid=Api&P=0&h=180')";
                    break;
                default:
                    document.body.style.backgrouundImage="url('https://i0.wp.com/www.metgraphics.net/wp-content/uploads/2018/09/background-39494.jpg?fit=2500%2C1367&ssl=1')";
                    break;
            }
        }
        document.getElementById("btn").addEventListener("click",async function()
        {
            const city=document.getElementById("place").value;
            const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=01ca7bcc375bb9192d47955e874fbe96&units=metric`);
            const data=await response.json();
            //console.log(data);
            data.name=city;
            information.innerHTML="<br>City:"+data.name+"<br>Temperature:"+data.main.temp+" C"+"<br>Humidity:"+data.main.humidity+" %"+"<br>Wind Speed:"+data.wind.speed+" m/s"+"<br>Pressure:"+data.main.pressure+" Pa"+"<br>Weather:"+data.weather[0].description;
            skyimage(data);
        });