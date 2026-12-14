# MBTA Dashboard

This project is a dashboard for visualizing data related to the MBTA. It contains both live data (via an API) and historical data (from a .csv). The user can interact with the dashboard to explore train data in different ways and contexts. While it focuses on the main rail lines (Red, Blue, Green, and Orange), there is still some data for other transportation modes, like bus, commuter rail, ferry, etc.

This README described the evolution of the project over the course of the semester.

## Brainstorming Sketches

Below shows some brain storming sketches I made during the process. These sketches helped guide and shape the final project.

![Sketch 3](<docs/Screenshot 2026-09-02 203254.png>)
![Sketch 5](<docs/Screenshot 2026-09-02 203307.png>)
![Project Idea showing live MBTA map](docs/IMG_7619.jpg)

## Loading the Initial Dataset

In week 2, I chose the `MBTA_Monthly_Ridership_By_Mode_and_Line` dataset to import and summarize. This is the "historical" data source. I imported it into the project as a `.csv` file. Then, I calculated the number of rows and columns in the dataset and displayed those numbers on the screen to the user. This exercise was a POC for importing a dataset, processing it, and displaying a "visualization" to the user. This was the initial building block for the work to come in the following weeks.

![Week 2](docs/image.png)

## Building and Iterating a ScatterPlot

Starting in week 3, I started creating a scatterplot using the `MBTA_Monthly_Ridership_By_Mode_and_Line` dataset. The plot represents the total ridership over time for each line:

- Red Line
- Mattapan Line
- Orange Line
- Blue Line
- Green Line
- Silver Line
- Bus
- All Bus
- Commuter Rail
- The RIDE
- Ferry
- Heavy Rail
- Light Rail

Some of these are aggregates, such as All Bus, Heavy Rail, and Light Rail.

### First Iteration

The first iteration of the scatterplot simply showed a title "Ridership By MBTA Line", the data in the form of a scatterplot (just the dots), a legend, and the x-axis showing the year.

![Week 3](docs/image-1.png)

### Second Iteration

In Week 4, I added a y-axis. I also added a slider to adjust the y-axis maximum. The point of this was to be able to zoom into the lines that have less ridership to se emore detail in the trends. An interactive element was also added where the user can hover over a dot on the scatterplot or on the legend, and it highlights that particular line by making the associated dots bigger while fading the dots for the other lines.

![Week 4](docs/image-2.png)

### Third Iteration

Week 5, I improved the hovering interaction by adding Voronoi regions. That way, the user doesn't have to hover over the dot exactly. It will still highlight the line if the user is hovering near it. I also connected the dots of the scatterplot to make it easier to distinguish the individual lines.

![Week 5](docs/image-3.png)

### Fourth Iteration

In week 10, I added a brushing capability where the user can click and drag to select a region to see the average monthly ridership across that time period.

![Week 10](docs/image-4.png)

## Creating a Live Map

Starting in week 6, I started to build a map using live data from the MBTA API. I could pull a lot of data from this data source, including data for drawing the lines, showing where each train currently is, alerts for stations, etc.

### First Iteration

The first iteration pulls the shape data and draws the Red, Green, Blue, and Orange lines on a white background. It also draws the current placement of all the trains, and it updates evey 10 seconds by making a new call to the API. It also has basic tooltips when hovering over a train showing some data obtained from the API.

![Week 6](docs/image-5.png)

### Second Iteration

In week 8, I added a new map view which shows the stop locations. This is static since the stops don't move. Clicking on a stop brings the user to a new tab with more information about that stop, like the typical hourly ridership, and the next trains or buses.

![Week 8](docs/image-6.png)

### Third Iteration

In week 11, I added a third map view for the lines, without any trains or stops added. When the user clicks on one of these lines, they get brought to a new tab where I incorporated the "Ridership By MBTA Line" Scatterplot. It auto-selects the line that the user clicked. The user also now has the option to select other lines and pre-set line combinations. The brushing is still an available feature.

![Week 11](docs/image-7.png)

### Fourth Iteration

In week 13, I added a new option to see the live maps layed on top of a geographic map of the Boston area. It also features zooming capabilities.

![Week 13](docs/image-8.png)

## Final Project

In the final iteration, I incorporated some peer feedback that I've received, including:

- Allowing the user to toggle multiple layers at once: Lines, Stops, Live Trains, and Geographic Map.
- In the live train tooltip, display the name of the stop instead of its number, to be more human readable.
- Included a last updated timestamp so the user knows how recent the data is
- Made the y-axis scaling smoother on the ridership scatterplot and set a minimum so it doesn't 0-out.

![Final Project](docs/image-9.png)
