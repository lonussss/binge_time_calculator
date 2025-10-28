# Binge Time Calculator

## Problem Statement 
As someone who loves to watch, more specifically binge shows, I often find myself wondering how much time it will take to finish an entire show or an entire list of shows I have marked down meaning to watch. Although I could just sit down and type in the show run time into my calculator, but I'm lazy, so I thought I'd streamline that process. 

## Solution 
Binge Time Calculator!! This web app fetches TV- show data from The Movie Database(TMDB) API and makes it easy for you and I to see how long that show you've been meaning to watch will take you in total. Hopefully the display will also make you reconsider your life choices spending THAT MUCH time watching a show. 

## API Used
- **API Name**: The Movie Database (TMDB) API
- **API Documentation**: https://developers.themoviedb.org/3
- **How it's used**: 
  - The `/search/tv` endpoint searches for TV shows based on user input, returning basic show information
  - The `/tv/{tv_id}` endpoint fetches detailed information for each show, including total episode count, number of seasons, and average episode runtime
  - The `/trending/tv/week` endpoint retrieves currently trending shows to display when the app first loads
  - I multiply the total episode count by average runtime to calculate total binge time in minutes, then convert to days/hours/minutes for display

  ## Features
  - **TV Show Search**: Search with results from TMDB's database
  - **Trending Shows**: Lists 10 trending shows on load of the website
  - **Time Breakdown**: Shows total time in days,hour,minuts
  - **Show Stats**: View seasons, episode counts, and runtime per show
  - **Visual Data**: Displays show poster, release data, etc
  - **Fun Messages**: Get some comments about how long you're gonna be spending watching the shows

  ## Setup Instructions
1. Clone this repository
   ```bash
   git clone [YOUR_REPO_URL]
   cd binge-time-calculator
   ```

2. Run `npm install` to install all dependencies

3. **Get your TMDB API Key:**
   - Go to https://www.themoviedb.org/signup and create a free account
   - Navigate to Settings > API and request an API key
   - Copy your API key (v3 auth)

4. **Create a `.env` file in the root directory** and add:
   ```
   VITE_TMDB_API_KEY=your_api_key_here
   ```
   ⚠️ Replace `your_api_key_here` with your actual TMDB API key

5. Run `npm run dev` to start the development server

6. Open the URL shown in terminal (usually http://localhost:5173)

## AI Assistance 
I used **Claude (Sonnet 4.5)** to help with this assignment: 
- **React Component Structure** : Claude helped me structure the app with state management utilizng `useState` hooks for search results, selected shows, and errors. I learned how to manage states for this user flow. I added the `searchPerformed` state to handle empty result message. 
- **API Integration Pattern**: Claude provided the async/await pattern with proper error handling for TMDB API calls. I learned how to chain multiple API calls together - first searching for shows, then fetching detailed information for each selected show. The `fetchShowDetails` function was my own addition to get episode counts and runtimes that weren't included in search results.

**Key Takeaway**: The most valuable thing I learned was how to properly structure a React app with separate components and how to chain multiple API calls together.


## Screenshots
![Binge Time Calculator - Start Page](screenshot1.png)
![Binge Time Calculator - Search and Add Shows](screenshot2.png)

## Future Improvements
- **Playback Speed Calculator**: Adjust calculations for watching at 1.5x or 2x speed
- **Day-Breakdown**: Taking user input on how many hours they want to watch a day, and seeing how many days that woudl take to binge
