// SPDX-License-Identifier: GPL-3.0-only
export default function setup(api) {
  // Faction layer: Galactic Empire (default), Trade Federation, Rebel Alliance. The ship class chosen for the campaign decides it.
  let FACTION='empire';
  const FACTION_ROWS={"trade":{"barrier":{"prop":"imperial.dominion:tfBarrier","name":"Durasteel Barrier"},"wall":{"prop":"imperial.dominion:tfWall","name":"Federation Wall Segment"},"watchtower":{"prop":"imperial.dominion:tfWatchtower","name":"Federation Watchtower"},"floodlight":{"prop":"imperial.dominion:tfFloodlight","name":"Floodlight Pylon"},"lampPost":{"prop":"imperial.dominion:tfLampPost","name":"Federation Lamp Post"},"fence":{"prop":"imperial.dominion:tfFence","name":"Durasteel Fence"},"generator":{"prop":"imperial.dominion:tfGenerator","name":"Fusion Generator"},"battery":{"prop":"imperial.dominion:tfBattery","name":"Power Cell Bank"},"solarField":{"prop":"imperial.dominion:tfSolarField","name":"Solar Collector Array"},"container":{"prop":"imperial.dominion:tfContainer","name":"Federation Cargo Container"},"tent":{"prop":"imperial.dominion:tfTent","name":"Prefab Shelter"},"medTent":{"prop":"imperial.dominion:tfMedTent","name":"Federation Field Medical"},"repairBay":{"prop":"imperial.dominion:tfRepairBay","name":"Federation Repair Bay"},"workshop":{"prop":"imperial.dominion:tfWorkshop","name":"Federation Workshop"},"commsUplink":{"prop":"imperial.dominion:tfCommsUplink","name":"Comms Uplink"},"storehouse":{"prop":"imperial.dominion:tfStorehouse","name":"Federation Depot"},"ammoDepot":{"prop":"imperial.dominion:tfAmmoDepot","name":"Munitions Bunker"},"motorPool":{"prop":"imperial.dominion:tfMotorPool","name":"Federation Motor Pool"},"habBlock":{"prop":"imperial.dominion:tfHabBlock","name":"Federation Worker Hab Block"},"habPodRow":{"prop":"imperial.dominion:tfHabPodRow","name":"Federation Hab Pod Row"},"diner":{"prop":"imperial.dominion:tfDiner","name":"Droid Diner"},"foodHall":{"prop":"imperial.dominion:tfFoodHall","name":"Federation Mess Complex"},"noodleBar":{"prop":"imperial.dominion:tfNoodleBar","name":"Federation Noodle Bar"},"grillPit":{"prop":"imperial.dominion:tfGrillPit","name":"Droid Grill"},"containerFlats":{"prop":"imperial.dominion:tfContainerFlats","name":"Federation Droid Flats"},"terraceRow":{"prop":"imperial.dominion:tfTerraceRow","name":"Federation Quarters Row"},"apartmentTower":{"prop":"imperial.dominion:tfApartmentTower","name":"Federation Hab Tower"},"highRise":{"prop":"imperial.dominion:tfHighRise","name":"Federation High-Rise Habs"},"laborExchange":{"prop":"imperial.dominion:tfLaborExchange","name":"Federation Labour Bureau"},"barterExchange":{"prop":"imperial.dominion:tfBarterExchange","name":"Federation Barter Exchange"},"academy":{"prop":"imperial.dominion:tfAcademy","name":"Federation Military Academy"},"policeStation":{"prop":"imperial.dominion:tfPoliceStation","name":"Federation Security Post"},"govOffice":{"prop":"imperial.dominion:tfGovOffice","name":"Federation Governor's Office"},"fuelDepot":{"prop":"imperial.dominion:tfFuelDepot","name":"Fuel Depot"},"landingPad":{"prop":"imperial.dominion:tfLandingPad","name":"Federation Landing Pad"},"militiaPost":{"prop":"imperial.dominion:tfMilitiaPost","name":"Federation Guard Post"},"housing":{"prop":"imperial.dominion:tfHousing","name":"Federation Barracks Block"},"residence":{"prop":"imperial.dominion:tfResidence","name":"Federation Residence Block"},"cottage":{"prop":"imperial.dominion:tfCottage","name":"Officer Quarters"},"apartmentBlock":{"prop":"imperial.dominion:tfApartmentBlock","name":"Federation Habitation Tower"},"tenement":{"prop":"imperial.dominion:tfTenement","name":"Federation Habitation Spire"},"colonyHall":{"prop":"imperial.dominion:tfColonyHall","name":"Federation Administration Hall"},"clinic":{"prop":"imperial.dominion:tfClinic","name":"Federation Medical Centre"},"hospital":{"prop":"imperial.dominion:tfHospital","name":"Federation Hospital Complex"},"canteen":{"prop":"imperial.dominion:tfCanteen","name":"Federation Mess Hall"},"schoolhouse":{"prop":"imperial.dominion:tfSchoolhouse","name":"Federation Academy"},"meetingHall":{"prop":"imperial.dominion:tfMeetingHall","name":"Federation Assembly Hall"},"researchLab":{"prop":"imperial.dominion:tfResearchLab","name":"Federation Research Lab"},"cargoTerminal":{"prop":"imperial.dominion:tfCargoTerminal","name":"Federation Cargo Terminal"},"library":{"prop":"imperial.dominion:tfLibrary","name":"Federation Archive"},"officeBlock":{"prop":"imperial.dominion:tfOfficeBlock","name":"Federation Office Block"},"tradePost":{"prop":"imperial.dominion:tfTradePost","name":"Federation Quartermaster"},"waterTower":{"prop":"imperial.dominion:tfWaterTower","name":"Water Reclamation Tower"},"waterPump":{"prop":"imperial.dominion:tfWaterPump","name":"Federation Pump Station"},"powerStation":{"prop":"imperial.dominion:tfPowerStation","name":"Federation Power Station"},"geoPlant":{"prop":"imperial.dominion:tfGeoPlant","name":"Geothermal Plant"},"restaurant":{"prop":"imperial.dominion:tfRestaurant","name":"Executive Club"},"bar":{"prop":"imperial.dominion:tfBar","name":"Droid Cantina"},"generalStore":{"prop":"imperial.dominion:tfGeneralStore","name":"Federation Commissary"},"bakery":{"prop":"imperial.dominion:tfBakery","name":"Ration Processing"},"washHouse":{"prop":"imperial.dominion:tfWashHouse","name":"Sanitation Block"},"repairShop":{"prop":"imperial.dominion:tfRepairShop","name":"Federation Maintenance Shop"},"granary":{"prop":"imperial.dominion:tfGranary","name":"Ration Silo House"},"habitat":{"prop":"imperial.dominion:tfHabitat","name":"Federation Habitat Module"},"greenhouse":{"prop":"imperial.dominion:tfGreenhouse","name":"Federation Hydroponics"},"shipPad":{"prop":"imperial.dominion:tfShipPad","name":"Federation Ship Pad"},"mulePad":{"prop":"imperial.dominion:tfMulePad","name":"Federation Supply Pad"},"musterYard":{"prop":"imperial.dominion:tfMusterYard","name":"Federation Muster Yard"},"revitYard":{"prop":"imperial.dominion:tfRevitYard","name":"Federation Revitalisation Yard"},"shopRow":{"prop":"imperial.dominion:tfShopRow","name":"Federation Commissary Row"},"marketHall":{"prop":"imperial.dominion:tfMarketHall","name":"Federation Trade Hall"},"marketExchange":{"prop":"imperial.dominion:tfMarketExchange","name":"Federation Exchange Hall"},"marketStalls":{"prop":"imperial.dominion:tfMarketStalls","name":"Federation Supply Stalls"},"foodStall":{"prop":"imperial.dominion:tfFoodStall","name":"Ration Kiosk"},"cafe":{"prop":"imperial.dominion:tfCafe","name":"Executive Cafe"},"theatre":{"prop":"imperial.dominion:tfTheatre","name":"Federation Auditorium"},"artisanWorkshop":{"prop":"imperial.dominion:tfArtisanWorkshop","name":"Federation Fabrication Shop"},"civicWorks":{"prop":"imperial.dominion:tfCivicWorks","name":"Federation Fabricator"},"reclaimWorks":{"prop":"imperial.dominion:tfReclaimWorks","name":"Federation Reclamation Works"},"townFoundry":{"prop":"imperial.dominion:tfTownFoundry","name":"Federation Foundry"},"utilityPlant":{"prop":"imperial.dominion:tfUtilityPlant","name":"Federation Utility Plant"},"procureOffice":{"prop":"imperial.dominion:tfProcureOffice","name":"Federation Procurement Office"},"techLibrary":{"prop":"imperial.dominion:tfTechLibrary","name":"Federation Data Archive"},"bathhouse":{"prop":"imperial.dominion:tfBathhouse","name":"Federation Sanitation Complex"},"waterReclaim":{"prop":"imperial.dominion:tfWaterReclaim","name":"Moisture Reclamation Plant"},"nuclearPlant":{"prop":"imperial.dominion:tfNuclearPlant","name":"Federation Fusion Plant"},"corpOffice":{"prop":"imperial.dominion:tfCorpOffice","name":"Federation Commerce Tower"},"barracks":{"prop":"imperial.dominion:tfBarracks","name":"Federation Barracks"},"quonset":{"prop":"imperial.dominion:tfQuonset","name":"Federation Barracks Hall"},"armyBarracks":{"prop":"imperial.dominion:tfArmyBarracks","name":"Federation Barracks Complex"},"clockTower":{"prop":"imperial.dominion:tfClockTower","name":"Federation Signal Tower"}},"empire":{"barrier":{"prop":"imperial.dominion:impBarrier","name":"Durasteel Barrier"},"wall":{"prop":"imperial.dominion:impWall","name":"Imperial Wall Segment"},"watchtower":{"prop":"imperial.dominion:impWatchtower","name":"Imperial Watchtower"},"floodlight":{"prop":"imperial.dominion:impFloodlight","name":"Floodlight Pylon"},"lampPost":{"prop":"imperial.dominion:impLampPost","name":"Imperial Lamp Post"},"fence":{"prop":"imperial.dominion:impFence","name":"Durasteel Fence"},"generator":{"prop":"imperial.dominion:impGenerator","name":"Fusion Generator"},"battery":{"prop":"imperial.dominion:impBattery","name":"Power Cell Bank"},"solarField":{"prop":"imperial.dominion:impSolarField","name":"Solar Collector Array"},"container":{"prop":"imperial.dominion:impContainer","name":"Imperial Cargo Container"},"tent":{"prop":"imperial.dominion:impTent","name":"Prefab Shelter"},"medTent":{"prop":"imperial.dominion:impMedTent","name":"Imperial Field Medical"},"repairBay":{"prop":"imperial.dominion:impRepairBay","name":"Imperial Repair Bay"},"workshop":{"prop":"imperial.dominion:impWorkshop","name":"Imperial Workshop"},"commsUplink":{"prop":"imperial.dominion:impCommsUplink","name":"Comms Uplink"},"storehouse":{"prop":"imperial.dominion:impStorehouse","name":"Imperial Depot"},"ammoDepot":{"prop":"imperial.dominion:impAmmoDepot","name":"Munitions Bunker"},"motorPool":{"prop":"imperial.dominion:impMotorPool","name":"Imperial Motor Pool"},"habBlock":{"prop":"imperial.dominion:impHabBlock","name":"Imperial Worker Hab Block"},"habPodRow":{"prop":"imperial.dominion:impHabPodRow","name":"Imperial Hab Pod Row"},"diner":{"prop":"imperial.dominion:impDiner","name":"Garrison Diner"},"foodHall":{"prop":"imperial.dominion:impFoodHall","name":"Imperial Mess Complex"},"noodleBar":{"prop":"imperial.dominion:impNoodleBar","name":"Imperial Noodle Bar"},"grillPit":{"prop":"imperial.dominion:impGrillPit","name":"Garrison Grill"},"containerFlats":{"prop":"imperial.dominion:impContainerFlats","name":"Imperial Trooper Flats"},"terraceRow":{"prop":"imperial.dominion:impTerraceRow","name":"Imperial Quarters Row"},"apartmentTower":{"prop":"imperial.dominion:impApartmentTower","name":"Imperial Hab Tower"},"highRise":{"prop":"imperial.dominion:impHighRise","name":"Imperial High-Rise Habs"},"laborExchange":{"prop":"imperial.dominion:impLaborExchange","name":"Imperial Labour Bureau"},"barterExchange":{"prop":"imperial.dominion:impBarterExchange","name":"Imperial Barter Exchange"},"academy":{"prop":"imperial.dominion:impAcademy","name":"Imperial Military Academy"},"policeStation":{"prop":"imperial.dominion:impPoliceStation","name":"Imperial Security Post"},"govOffice":{"prop":"imperial.dominion:impGovOffice","name":"Imperial Governor's Office"},"fuelDepot":{"prop":"imperial.dominion:impFuelDepot","name":"Fuel Depot"},"landingPad":{"prop":"imperial.dominion:impLandingPad","name":"Imperial Landing Pad"},"militiaPost":{"prop":"imperial.dominion:impMilitiaPost","name":"Imperial Guard Post"},"housing":{"prop":"imperial.dominion:impHousing","name":"Imperial Barracks Block"},"residence":{"prop":"imperial.dominion:impResidence","name":"Imperial Residence Block"},"cottage":{"prop":"imperial.dominion:impCottage","name":"Officer Quarters","info":"Quarters for officers: private housing for the base commanding officers."},"apartmentBlock":{"prop":"imperial.dominion:impApartmentBlock","name":"Imperial Habitation Tower"},"tenement":{"prop":"imperial.dominion:impTenement","name":"Imperial Habitation Spire"},"colonyHall":{"prop":"imperial.dominion:impColonyHall","name":"Imperial Administration Hall"},"clinic":{"prop":"imperial.dominion:impClinic","name":"Imperial Medical Centre"},"hospital":{"prop":"imperial.dominion:impHospital","name":"Imperial Hospital Complex"},"canteen":{"prop":"imperial.dominion:impCanteen","name":"Imperial Mess Hall"},"schoolhouse":{"prop":"imperial.dominion:impSchoolhouse","name":"Imperial Academy"},"meetingHall":{"prop":"imperial.dominion:impMeetingHall","name":"Imperial Assembly Hall"},"researchLab":{"prop":"imperial.dominion:impResearchLab","name":"Imperial Research Lab"},"cargoTerminal":{"prop":"imperial.dominion:impCargoTerminal","name":"Imperial Cargo Terminal"},"library":{"prop":"imperial.dominion:impLibrary","name":"Imperial Archive"},"officeBlock":{"prop":"imperial.dominion:impOfficeBlock","name":"Imperial Office Block"},"tradePost":{"prop":"imperial.dominion:impTradePost","name":"Imperial Quartermaster"},"waterTower":{"prop":"imperial.dominion:impWaterTower","name":"Water Reclamation Tower"},"waterPump":{"prop":"imperial.dominion:impWaterPump","name":"Imperial Pump Station"},"powerStation":{"prop":"imperial.dominion:impPowerStation","name":"Imperial Power Station"},"geoPlant":{"prop":"imperial.dominion:impGeoPlant","name":"Geothermal Plant"},"restaurant":{"prop":"imperial.dominion:impRestaurant","name":"Officers' Club"},"bar":{"prop":"imperial.dominion:impBar","name":"Garrison Cantina"},"generalStore":{"prop":"imperial.dominion:impGeneralStore","name":"Imperial Commissary"},"bakery":{"prop":"imperial.dominion:impBakery","name":"Ration Processing"},"washHouse":{"prop":"imperial.dominion:impWashHouse","name":"Sanitation Block"},"repairShop":{"prop":"imperial.dominion:impRepairShop","name":"Imperial Maintenance Shop"},"granary":{"prop":"imperial.dominion:impGranary","name":"Ration Silo House"},"habitat":{"prop":"imperial.dominion:impHabitat","name":"Imperial Habitat Module"},"greenhouse":{"prop":"imperial.dominion:impGreenhouse","name":"Imperial Hydroponics"},"shipPad":{"prop":"imperial.dominion:impShipPad","name":"Imperial Ship Pad"},"mulePad":{"prop":"imperial.dominion:impMulePad","name":"Imperial Supply Pad"},"musterYard":{"prop":"imperial.dominion:impMusterYard","name":"Imperial Muster Yard"},"revitYard":{"prop":"imperial.dominion:impRevitYard","name":"Imperial Revitalisation Yard"},"shopRow":{"prop":"imperial.dominion:impShopRow","name":"Imperial Commissary Row"},"marketHall":{"prop":"imperial.dominion:impMarketHall","name":"Imperial Trade Hall"},"marketExchange":{"prop":"imperial.dominion:impMarketExchange","name":"Imperial Exchange Hall"},"marketStalls":{"prop":"imperial.dominion:impMarketStalls","name":"Imperial Supply Stalls"},"foodStall":{"prop":"imperial.dominion:impFoodStall","name":"Ration Kiosk"},"cafe":{"prop":"imperial.dominion:impCafe","name":"Officers' Cafe"},"theatre":{"prop":"imperial.dominion:impTheatre","name":"Imperial Auditorium"},"artisanWorkshop":{"prop":"imperial.dominion:impArtisanWorkshop","name":"Imperial Fabrication Shop"},"civicWorks":{"prop":"imperial.dominion:impCivicWorks","name":"Imperial Fabricator"},"reclaimWorks":{"prop":"imperial.dominion:impReclaimWorks","name":"Imperial Reclamation Works"},"townFoundry":{"prop":"imperial.dominion:impTownFoundry","name":"Imperial Foundry"},"utilityPlant":{"prop":"imperial.dominion:impUtilityPlant","name":"Imperial Utility Plant"},"procureOffice":{"prop":"imperial.dominion:impProcureOffice","name":"Imperial Procurement Office"},"techLibrary":{"prop":"imperial.dominion:impTechLibrary","name":"Imperial Data Archive"},"bathhouse":{"prop":"imperial.dominion:impBathhouse","name":"Imperial Sanitation Complex"},"waterReclaim":{"prop":"imperial.dominion:impWaterReclaim","name":"Moisture Reclamation Plant"},"nuclearPlant":{"prop":"imperial.dominion:impNuclearPlant","name":"Imperial Fusion Plant"},"corpOffice":{"prop":"imperial.dominion:impCorpOffice","name":"Imperial Commerce Tower"},"barracks":{"prop":"imperial.dominion:impBarracks","name":"Imperial Barracks"},"quonset":{"prop":"imperial.dominion:impQuonset","name":"Imperial Barracks Hall"},"armyBarracks":{"prop":"imperial.dominion:impArmyBarracks","name":"Imperial Barracks Complex"},"clockTower":{"prop":"imperial.dominion:impClockTower","name":"Imperial Signal Tower"}}};
  const FACTION_DOLLS={"trade": {"base": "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", "leader": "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"}, "rebel": {"base": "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", "leader": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABkCAYAAAA2VDb+AAAM/UlEQVR4Xu1cSWzb2Bn+SWqLvMSO48yMO+PYTuI4qz3Zk1kKDNprL1OgQC+9doCilx577K3XufXSorf2NB300h6mBVoMkMYpEmdznMXLZLUd27IkSuJafI96FEVREp9MygmaLyDkSCIf3/f+/f0U0Vv8f0Pq5vQ/+eQTG+PZtu0elmWRaZt07eq1rt4LR1cG5ROXJGc4EABg8vjbNE3379nZ2a7cU1cJ8OLTTz91Zk9Euq67hPC/DcNgRN24caMrRMQ2yJWPrtiyJLur7hV9LgmVSsXlBlKAyUMi2Psy0cL8Qmz3x5GIwwZcunTJlgK4hcj7VYADEwcBAAjSKloct9aAWAgolUruRGRZdv/GKru6J0lULpfrbkhVVdc+gIzJqUk7bimIhQDcvKIorqHjKFVKZJjVVSbJ1XsOzdCICw4kgpMXJ5zliQAzMzP2+fPnmYG7c+eONDc3J2GVQQQMGnd9+WKetgvbpJZVsslmus6PZDpJlm2RYRmUyWYok87QmTNnXKMZByIzMidPnrQx4WQyyUSdu7dEwhEy/losFSmbybrf8wPeoFQusfOTiWSd+szPz0d2vxyRqYCckJmRwwSTinPjsObc0kOcud/PVXLM0HH/7wUIwOTxOUhLpVJxLHzNFsV59akTU7Ze1mhy4h06sL+fdN0gWXYmDui6SZru2IRSqUK6YVK5olMuXybTVmjh/hvqBjnm78xLR48etb/42We0b6CHrSwmrVfdXaFYpu2C4zFebWzTVq7I3nu0vE4Pl3Nxro2LyIxgEH75xY/tD0b2UUKR6PHSS/rNb/9EV68vkKYZ7MCKG9WDJIkqms7+/+jBd2SaTpQYNyKzAUGoVAxSZInWN/K0mSsw8cbqP3u5yb6eL5Qot606fxdL9KL6PtRkYeFhrOrJEasEwH8lk048kEkn6Ceff0wj7w0FL6rH2X04MxH8nRgQqwSsruYoXyzT+sa2GwaXyjqZpsVWOV8oMykAVLVCluWwoOm1iDFuxErAV3/9h3T54oy9lVNdSSiXNabnwHZeZQQBMI4gBiio3dF/IFYVAD67MuHG92xAuaba1bIAA1994G/fdK8mEKsEAIps0+OVl8wT5FWTSUBf1gmUTMupDAH8lecQ3ULsBNxb3CKJZDIsojsLq8wWHDk4wIyiH5IskS3FLpR1iMTVnDp1ii2jE+pCjyXSNI2Fv4mE4wVKpbK7uumUQkfGBpmL5MjlNXr6Mk+mTV2JADk6JuAXP//cHhroIVXV6NHSOq2uF8i0THpnqJcGBvaQoRs0tK+Xhvf1sbE0Xac/fz1LRtXQ7e1L0w8+PkpDg70sMdrKV+jZi03KZFJ0+tgoFYoVWny6SfMPXpBpW9Tfl6VkQqZsNkV/+ONfOr7vBqlreCckfv2rn9oHR/a631YUma7PrdA33z6oGjWLhgZ76Ec/POEau3sPn9O3s0tuSezc9CidmhppOiK/uSfPc3XXffdAP00ff5++/N1XHd8/R2Q2wPHt5Ja1ALVUoVJZcwkYe3+IVtfz9Gh5g30+e3OF1jeKdV7Ci+ljI9STTTVcF9HjjmdeRWQEcCveDuenD9LLtbzr65efbLjn8loCrx1OHTrACDBgQWNCxyYXiYsXsIJeX94MyPM/Oj+B3KcOe/bsYUYSNQBeNeawvAFDxOiYgKotqwM3cO2A1PjCzAfu7hAm7qTKuntgzqlqHlEXMaG6pMhkUzRS0TEBQfCrgTfq82NidJiOjO9nb/PJ870BXjDxSwIHDG5Ff90ICChdJhNY2ebycO70KPX3ZZjOY/URO+DVXw1ucYkdo2MJ2Ngq1GVtYY2gF1jhvp4Me8sJmpwaIIyhFyic+GEhYooAQgScO3eOjYry93/nntCXv/8nff33m65B0zuw1kfGh+nDk99zSQAR2UySLsyMUjpVdVIBc83nS3T8+HF7YmLCnjg80TEbQm7Qq5NO2duixZU1FvpyXRbFewf62IGoeHbuCRtDLTulsUQieH1SyQQzuPguCONbap1ASAKuXbsmYfW929vUQkN5NSgMUDke+2DQ/eqNu89Y0NQMfDFAANtg6RChCeDiD/BABa97+7JMGoJigKAN0la49OEYyxG4NP372iKpJa2Je3VWH4foOF6EJsDb3ODt8BgcyDo3jH87DFgwme9fOsySHqCiGfSv/zxuGglyFcB5sAWdCEFoAjgwqLPiTncHghqOKELWnmyaPr4w4QY/G1sq3b7/vG5uiiKx8XEvfP+Rb7qKQpgALp6cAGR8zdAqEGqFd4f76fTxETeGQDndCwRCqCZxAhgJslN3EIWQF+Dgk4fe9/WmqaiqhN4HWbJpcG+GrR7ksb831bAFHhaT4/tp7dU2PV8tuqfAK0A9FLlmh7gEIIjqBEIEXLhwgXkArgLQfEWxKF9wgqLNXJERAGKwSpZlMjc5NOgEO6I4cWQ/befLVCw5gRCCHzkls73DiuaEwtwOIJ8YHR21V1ZWhDLl0AQwd1PVfXYzlsUm+WBxk3p7UmRbFt1//KphjiAku8eJ+f0oV2oRXiIhsSTHj0Nj+2juHmINYllhUdWoqBIpikaZTIbdF3IHvHZSUA3FFnw/Lo5JI+iAuBUKBfb//v5+9p5T6w82xM2cgyMltaQm6HuO9wm+Lj7r6elh4yOHwFb80tJSqDlxhJIAiyxKSIk6CfC3sOA+m03Un/tz+N1m0PdaXZeDq0En8UAoLyB7voYV40aQQXYSmWb9PLIis+aJhqPaPOVOQpYavqMklKbX5Q0UXjuAsUbHRoXigVASsLa2Rr29vZROO1Eah1fc0CLj7QKrLfPOytzNrgsCkTny1edxQbOFaIZQEgA9h8FBmormJ9gDf8rabaAEDxXCffEmLGaoBdPkUARg0l595b53V2HDEzjBz+XLl210prVSxWYIpQIAxNu76hh8/NC4vfhokVnd27dvS1PHp+yEnGDZMdpkuTiePXtWSC+vX7/uWnJct9nNnzl7hsUlPE/Bqy7YWRKaAPTuYbCLFy/a6PBkk/OV5ebvzkvQWawO+v3glgLtQhscPnyYEYYxFhZaNEr5aO0kJA6lAl5gkJs3bzJx8+PU9CnWKxgV4BlagaulVwLsapNFWAgRcPXqVdcW8ESkDlZtm9vbCd4pzIBaoBfeIIoDrlMEoQm4PefoIiaOyNDrh/3gccJO6wPt4Jc29n8ha9NhhwhffajB+Pi4OyQiRo4oVaEZ/A9VBEplG4SWAODEiRNsstwNNtgBq+aaugW/GogSL0QA4DU8zA9HZ/M6gj8+CTLOrRDaDXJgwHyhSLncNnNxZrX/f7egaTptbuXo/dExe3UN6biYERAiAGnn4tJ3rNvDLYx4CBBlPwqsPHnKslB2P3gEzzRo39B+e+PVeijZFCIgXy5TuVJxStFVfy9JMg0ND9uv1takW7duSdPT06x2gJqB3ws8fNjY/or+IlwPwZU/aApDqFMM8bo+ScgVChHwbHlZ6ts7yMJPlLus6oMRmiYmdlEDq84e0vA9lBUGQgQAqOKUVDzRUXN5qXRtM1PUCrcCwul2MAydjOrzhxwiW2XCXoBYGurcGES9t7eHcpubrr419gg46oIDzw74JxQUzHAVQ4Un6BwvUqn6okk6naKtjY1Q+g8IS8DW1lbdxUtqrWzt9RQc3s1LiCkSnSBb4Hdn3L+3S6a2NurvR6vUP4rXDuISEAI7DYF3er4IYieg3WTafR43IidAeEKsmlwzDVEa0TCInIB2Rq7h812OpYWNYBh4V9RvxIIMoBdhgqcoEdpdiODYsWM2/z0AL1pNfnJy0m4ocEhEDx/E+/BU7CqwE3RDPV5rAuKRz3rEQoC7V1dNmPh2Wjvw5MftQBFMbTtBLATcvXtXwjYaQmVWq9fR9uY8I9wMKH9jq4tvw7Pd3lLtJzbiQixeAEaQ/4oE4N9TDAKMIP9FCZDAzonFRHdBBd4kxKICUeGN9QKi4ezp06cbY4Au4bWRgDDlrzjw2hCwW4iFAOGM0LPf0G1ETgCqwqIEwGYEnSN6nU4QOQGdQNRoRonXggBgt0iIhQC00iD15dVg3sTYDBB1PC/EQ2fkDvwBqrgRabB59NCYjV0abFCU1DwpyQxLZwxdY+8pCaLlp/VbVlNHJmwbe4yW6TREyE5HqoXfFSSbVl6sRXqPfkSaC7DGCNOkcqnInicy9ELdeEENH5ioXlbdH1TqNmJRgaZZbED/kAyx2EVETID4HqGkxCrhbREpAegNFAV+XmM3sbujvwboKgG75etbIRYCmlqCDlQkbkRKQDdi96gRKQGdANKym8RFSoCT1bXv6vCiG2WvrtkAVs83nJ/NDDwCyDH0CouPFPbYTeN5o+8OiwcXAohUAkxdY81TsoRHW50Hqr2HaVk0sn+gbkKmhto/WmicH2FpOMeI95flIiUAPYOiywWJgdKInvcWbxEN/gfQorkjW53hUAAAAABJRU5ErkJggg=="}};
  const FACTION_PORTRAITS={"base": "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", "leader": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAADkElEQVR4XrVWzY4bRRDu6u7p8TjZZR1CYHe1V0QOCCHlkAMccuABOHHkPXkA3oAbQiIBrQLB8fpnfqq7qlD1rB3H+G+DtmRZtqarvqqvvqoeePHdC3Of5kXkmPgAsDqWPY7yMuYIAAAQEWbKAAqTsSB/DsP4g+kzMwBUw7MiVMZAiojYUGqOiX64AhF2vhw9ugzlUEQoJeci2NA2Hrupc9LXtMf290CsdaPRZQgVpcjClBITUUrGQExOJHrft2Sn7QMQ4XJwxmK6rmYWMCZGZOKUMGJHKS7mi9Howf+pwFoXiJIxQsQi0GFkophS27RMHDEhphD2ZXmgyU1dE9Hk7Xg+vTmpnGERo8IWIUyAGFNKofR71LSfIiFG51zTtLGefHvVFlZDiZiBNz//Wf0yC86CsOwZpo0KVNqr0wBQz6dN3Vgwtjz56dVDZtLH2lbBZIaldd7mv+85rpvv2mYptXwQwPsiz609OX1SDfmv19dGJIRSwCJ2PYZ+M19dXQ2HYfzPterde+e28OG/fvZNKAcWLAuniLPpzcuXv8aIFtxsOmehsqwQ27peEMXV9HrnT0YjSjS9qb/86rn39tXvv00mb6x1G3T5jz+5YCLELjbNfFZPp3VWjRhQmWLXAUBRhI/ORogdkS4M73wRgrUWsQWwbYOUYtcl3VC3BL4zXy/mCbGu68Vi9nb8ZrGoiRJodN05/Y4T0W0xGFQbkrfWgbXj8d9NXSM2PcDGGW+tta63oihCUUTmVkQA3q0BMdYYWPoqss5FXn/eF1pQEWJsmbfM9HpbhDkrLsuECHMFGrYwCThl1rQLnFJ1+rgcnlLEXCiI8Nb0NYO+Isn6vv295FGky3sZrEEnza0Y2Thvn37x+YPRebOYLebzyWS8TGtbBf/dJP2wLtnXjNEUxoV8E0CM8cnjy4ePLrqmpkTMvBrjreO2BMi0LDN4r96c1eoZGGEQMkKKtnbN7TIFyCH6tb6qlXYsehBtpY5h77jGJ/dX06aK1ujL/dITYIzbkRGABWudyiErYslPdgQV24YjfP/DjysM6fdWXjW7AIyIdc77omc8r43ei7d6eSLuy8rZ+yNY1XcAIlZ55Sx03Hbfmz5G1WLfyDvYKuIhL//6+o87xL27+Z6buzseayrTGGNu0b3AqEzPLy4Gg0pn8h4wPAB8+tl5GUoFuIcaFKBrG2zbQ3L4QFOALGRV9wfG2Gv/At9vnMDgbE+YAAAAAElFTkSuQmCC", "medic": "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", "gunner": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAFxklEQVR4Xo1WW28bRRSeMzO7thM7Ttzc6ramJYB6o1AoLRdxLRW3BwQPwBtv/Bf4AUgIXkFISPCAkBBCIKRSVFVFpWqBJiVtUkhC3Njr9V7ndtDsJm3SbEg/P9jey5wz33fOdwaeP/U82QgAIqTZMz7w2hOTQSTKJXb+ivfrdK/kUsQ7nt0eHIteohR6gRDSUAoESaPmEiCICACI9sf2C6+hIAAioUCCRPUjVR9kQulKCRglxmAilMOpw6i56xh8q1yE1F4oh6vMdZ0njzaPP7QvTeWVuc7pCwv/tJOSQ+9yF8UUgWWELN2Mju0f3dcar1XLSSriRA5XebPhfvPz/PQ/ocvuKkZxAASijdEI++/bqTUuLXtuyfV6sefHQuoDeyptL/FjAqiAMgDL3lZMFAcwhhDEE4cnO93wg4+/v3Bl8e2XH37p2YNSqlRqSmGsSpaXOzLsppoOju4aLPGtVKG4CYRYAXbuqByeanz42emZi9MvjsmPPv3p95lFKbXnR6k0u8cHY2/Z82OW+k3dVnmRFaFYZKXN2Ei50w3OXbrx3oOV4xPsxxl55Xr73Tcea+4cZhRq1Upr18j7n/y4l/snG/5n/qjDWSFLBRQBsfw4HFa8UAsRp+qXvxUaDMJ0YcmrVivKQIr8lRePHX300J+nz/7w5XdQUwQYFilR1AdZJkkiXYcNDQ1+Pd1tVpmH/ODURKcX9frJ6Fj9ZqePSCbG6vveeaU0vnPmi4tKasZsG96BAg0MGkrJ0ko0v+g9/ei+a7Ly7bw+9dyR3ZN1rU0qVHvZc4jqB+H83zcvXJrbO9V86+WDdtumQAQ48dSJO72IECSEM3jq0PD4yGAviONEHpiaLJUcY5BmLQ0AfihihZ9/dSboR+OjQzCwIxZAbcIb1iumCAASYS7MdKcmQgRKEDu9qNVsJEIaBM5Ztxf++Ve7MVrvdgOl9R9XFwdr0eSe1uaGoIXSIyKjpBviQkeEUdLrJ+d+m5udbw+UXTRIAcJIUAp+P6rXBqJYBmFiiE1rsw8WN1oOJGSha4hM8844c36258cPH9oNWYDZueVK2Z26Z2yg4vRCScp1o7WlZyNH2wRggFqpNJXtTsg5uzq7uLASv37yQD+ImXVya957myPtiN4M0FgDsGmtxzYBCDG2LbLe0NqUS/zs5X8luEzF0gAqu5xQph8ZY6xDbganUHR5jSJKgdGMWbBDQhsyWHEvz3YYEKAsY2P1dStm0STifpgW38k2W6Z6iEghlJSGcNAaU6EqFQdyelaVWve1Cfzk8XsYo3Y0bgIicRkyGczMtYEypTUhpDY+0g1kFEtGYevN3wZ/47l7o0T4QcJskxSQqPSOVmtCKZ2kihBSH6q0O/HVG91L1zy99Ri4Bb7Q9v+YWbqx0HGcYk8HQliWbb5JpY3D6YBDGUUhTb4JsLezlsrMYn2a8MjB1ooXUgo8G4H2+c1sZa/k7+VGYhClsjMm/0spddySUy5zt8Q4p5QaY43JPj82UhsoO1LpKFHcFsf/zb8NqW3Mwx5qiC0t7ji8VKo3GozZCcFfOHHvyFDZD9PT5+eiRAEhUlmut0XWtGtP3QqGGpOU9IPq0BBjDBH5cK0cp/a0MzlWm76+4jo0LynMPttg3SZWWQSrBGSS5d7N+1EildHauA51HaqUCcKE5MKuW74w1u28rQxWacsbEs75rSHNo1gKpZVVDMcbAwbhzVePEsQbi125ViT/j3x13w+DMFXKCKl0Jr6tAUQexmkqjNI6TlSaqtbuHa+fOhIn8tzFuVSo3EhuG8JG5NcNEofTa9f/XV7ppUKnKZPWu4k9/ABwr58ojUprKe3R8+jhVpxIz4+jSChtyxwA4kTM/LWQeeUqDGK55O6/v5l7htas40crXoRIjDa0XF2tZ6tBKPNjs5TqmccfOHZkr5CKUsg3TrIaN9qEoVgvgzGG2t7KVbDcJ4n1K84ouGXiVnAtnf8A0Zba5Q4JzQ4AAAAASUVORK5CYII="};
  const FACTION_TABLES={
    empire:{OUTFITS:{'imperial.dominion:stormtrooper':{squad:['dropnaut']},'imperial.dominion:b1droid':{squad:[]}},
      CRAFT:{kestrel:{prop:'imperial.dominion:kestrelShuttle',ramp:'imperial.dominion:kestrelRamp',wreck:'imperial.dominion:kestrelShuttleWreck',name:'Imperial Shuttle'}},
      BUILDABLES:FACTION_ROWS.empire},
    trade:{OUTFITS:{'imperial.dominion:stormtrooper':{squad:[]},'imperial.dominion:b1droid':{squad:['dropnaut']}},
      CRAFT:{kestrel:{prop:'imperial.dominion:tfKestrel',ramp:'imperial.dominion:tfKestrelRamp',wreck:'imperial.dominion:tfKestrelWreck',name:'Federation Troop Transport'}},
      BUILDABLES:FACTION_ROWS.trade}
  };
  FACTION_TABLES.empire.CRAFT.fighter={prop:'imperial.dominion:tieScout',wreck:'imperial.dominion:tieScoutWreck',name:'TIE Fighter'};FACTION_TABLES.trade.CRAFT.fighter={prop:'imperial.dominion:tfFighter',wreck:'imperial.dominion:tfFighterWreck',name:'Droid Fighter'};
  FACTION_TABLES.empire.OUTFITS['imperial.dominion:rebelTrooper']={squad:[]};
  FACTION_TABLES.trade.OUTFITS['imperial.dominion:rebelTrooper']={squad:[]};
  FACTION_TABLES.rebel={
    OUTFITS:{'imperial.dominion:stormtrooper':{squad:[]},'imperial.dominion:b1droid':{squad:[]},'imperial.dominion:rebelTrooper':{squad:['dropnaut']}},
    CRAFT:{kestrel:{prop:'imperial.dominion:rbLander',ramp:'imperial.dominion:rbLanderRamp',wreck:'imperial.dominion:rbLanderWreck',name:'Rebel Troop Lander'},
      fighter:{prop:'imperial.dominion:rbXwing',wreck:'imperial.dominion:rbXwingWreck',name:'X-wing'}},
    BUILDABLES:{"barrier":{"prop":"imperial.dominion:rbBarrier","name":"Durasteel Barrier"},"wall":{"prop":"imperial.dominion:rbWall","name":"Rebel Wall Segment"},"watchtower":{"prop":"imperial.dominion:rbWatchtower","name":"Rebel Watchtower"},"floodlight":{"prop":"imperial.dominion:rbFloodlight","name":"Floodlight Pylon"},"lampPost":{"prop":"imperial.dominion:rbLampPost","name":"Rebel Lamp Post"},"fence":{"prop":"imperial.dominion:rbFence","name":"Durasteel Fence"},"generator":{"prop":"imperial.dominion:rbGenerator","name":"Fusion Generator"},"battery":{"prop":"imperial.dominion:rbBattery","name":"Power Cell Bank"},"solarField":{"prop":"imperial.dominion:rbSolarField","name":"Solar Collector Array"},"container":{"prop":"imperial.dominion:rbContainer","name":"Rebel Cargo Container"},"tent":{"prop":"imperial.dominion:rbTent","name":"Prefab Shelter"},"medTent":{"prop":"imperial.dominion:rbMedTent","name":"Rebel Field Medical"},"repairBay":{"prop":"imperial.dominion:rbRepairBay","name":"Rebel Repair Bay"},"workshop":{"prop":"imperial.dominion:rbWorkshop","name":"Rebel Workshop"},"commsUplink":{"prop":"imperial.dominion:rbCommsUplink","name":"Comms Uplink"},"storehouse":{"prop":"imperial.dominion:rbStorehouse","name":"Rebel Depot"},"ammoDepot":{"prop":"imperial.dominion:rbAmmoDepot","name":"Munitions Bunker"},"motorPool":{"prop":"imperial.dominion:rbMotorPool","name":"Rebel Motor Pool"},"habBlock":{"prop":"imperial.dominion:rbHabBlock","name":"Rebel Worker Hab Block"},"habPodRow":{"prop":"imperial.dominion:rbHabPodRow","name":"Rebel Hab Pod Row"},"diner":{"prop":"imperial.dominion:rbDiner","name":"Field Diner"},"foodHall":{"prop":"imperial.dominion:rbFoodHall","name":"Rebel Mess Complex"},"noodleBar":{"prop":"imperial.dominion:rbNoodleBar","name":"Rebel Noodle Bar"},"grillPit":{"prop":"imperial.dominion:rbGrillPit","name":"Field Grill"},"containerFlats":{"prop":"imperial.dominion:rbContainerFlats","name":"Rebel Soldier Flats"},"terraceRow":{"prop":"imperial.dominion:rbTerraceRow","name":"Rebel Quarters Row"},"apartmentTower":{"prop":"imperial.dominion:rbApartmentTower","name":"Rebel Hab Tower"},"highRise":{"prop":"imperial.dominion:rbHighRise","name":"Rebel High-Rise Habs"},"laborExchange":{"prop":"imperial.dominion:rbLaborExchange","name":"Rebel Labour Bureau"},"barterExchange":{"prop":"imperial.dominion:rbBarterExchange","name":"Rebel Barter Exchange"},"academy":{"prop":"imperial.dominion:rbAcademy","name":"Rebel Military Academy"},"policeStation":{"prop":"imperial.dominion:rbPoliceStation","name":"Rebel Security Post"},"govOffice":{"prop":"imperial.dominion:rbGovOffice","name":"Rebel Governor's Office"},"fuelDepot":{"prop":"imperial.dominion:rbFuelDepot","name":"Fuel Depot"},"landingPad":{"prop":"imperial.dominion:rbLandingPad","name":"Rebel Landing Pad"},"militiaPost":{"prop":"imperial.dominion:rbMilitiaPost","name":"Rebel Guard Post"},"housing":{"prop":"imperial.dominion:rbHousing","name":"Rebel Barracks Block"},"residence":{"prop":"imperial.dominion:rbResidence","name":"Rebel Residence Block"},"cottage":{"prop":"imperial.dominion:rbCottage","name":"Officer Quarters"},"apartmentBlock":{"prop":"imperial.dominion:rbApartmentBlock","name":"Rebel Habitation Tower"},"tenement":{"prop":"imperial.dominion:rbTenement","name":"Rebel Habitation Spire"},"colonyHall":{"prop":"imperial.dominion:rbColonyHall","name":"Rebel Administration Hall"},"clinic":{"prop":"imperial.dominion:rbClinic","name":"Rebel Medical Centre"},"hospital":{"prop":"imperial.dominion:rbHospital","name":"Rebel Hospital Complex"},"canteen":{"prop":"imperial.dominion:rbCanteen","name":"Rebel Mess Hall"},"schoolhouse":{"prop":"imperial.dominion:rbSchoolhouse","name":"Rebel Academy"},"meetingHall":{"prop":"imperial.dominion:rbMeetingHall","name":"Rebel Assembly Hall"},"researchLab":{"prop":"imperial.dominion:rbResearchLab","name":"Rebel Research Lab"},"cargoTerminal":{"prop":"imperial.dominion:rbCargoTerminal","name":"Rebel Cargo Terminal"},"library":{"prop":"imperial.dominion:rbLibrary","name":"Rebel Archive"},"officeBlock":{"prop":"imperial.dominion:rbOfficeBlock","name":"Rebel Office Block"},"tradePost":{"prop":"imperial.dominion:rbTradePost","name":"Rebel Quartermaster"},"waterTower":{"prop":"imperial.dominion:rbWaterTower","name":"Water Reclamation Tower"},"waterPump":{"prop":"imperial.dominion:rbWaterPump","name":"Rebel Pump Station"},"powerStation":{"prop":"imperial.dominion:rbPowerStation","name":"Rebel Power Station"},"geoPlant":{"prop":"imperial.dominion:rbGeoPlant","name":"Geothermal Plant"},"restaurant":{"prop":"imperial.dominion:rbRestaurant","name":"Command Club"},"bar":{"prop":"imperial.dominion:rbBar","name":"Field Cantina"},"generalStore":{"prop":"imperial.dominion:rbGeneralStore","name":"Rebel Commissary"},"bakery":{"prop":"imperial.dominion:rbBakery","name":"Ration Processing"},"washHouse":{"prop":"imperial.dominion:rbWashHouse","name":"Sanitation Block"},"repairShop":{"prop":"imperial.dominion:rbRepairShop","name":"Rebel Maintenance Shop"},"granary":{"prop":"imperial.dominion:rbGranary","name":"Ration Silo House"},"habitat":{"prop":"imperial.dominion:rbHabitat","name":"Rebel Habitat Module"},"greenhouse":{"prop":"imperial.dominion:rbGreenhouse","name":"Rebel Hydroponics"},"shipPad":{"prop":"imperial.dominion:rbShipPad","name":"Rebel Ship Pad"},"mulePad":{"prop":"imperial.dominion:rbMulePad","name":"Rebel Supply Pad"},"musterYard":{"prop":"imperial.dominion:rbMusterYard","name":"Rebel Muster Yard"},"revitYard":{"prop":"imperial.dominion:rbRevitYard","name":"Rebel Revitalisation Yard"},"shopRow":{"prop":"imperial.dominion:rbShopRow","name":"Rebel Commissary Row"},"marketHall":{"prop":"imperial.dominion:rbMarketHall","name":"Rebel Trade Hall"},"marketExchange":{"prop":"imperial.dominion:rbMarketExchange","name":"Rebel Exchange Hall"},"marketStalls":{"prop":"imperial.dominion:rbMarketStalls","name":"Rebel Supply Stalls"},"foodStall":{"prop":"imperial.dominion:rbFoodStall","name":"Ration Kiosk"},"cafe":{"prop":"imperial.dominion:rbCafe","name":"Command Cafe"},"theatre":{"prop":"imperial.dominion:rbTheatre","name":"Rebel Auditorium"},"artisanWorkshop":{"prop":"imperial.dominion:rbArtisanWorkshop","name":"Rebel Fabrication Shop"},"civicWorks":{"prop":"imperial.dominion:rbCivicWorks","name":"Rebel Fabricator"},"reclaimWorks":{"prop":"imperial.dominion:rbReclaimWorks","name":"Rebel Reclamation Works"},"townFoundry":{"prop":"imperial.dominion:rbTownFoundry","name":"Rebel Foundry"},"utilityPlant":{"prop":"imperial.dominion:rbUtilityPlant","name":"Rebel Utility Plant"},"procureOffice":{"prop":"imperial.dominion:rbProcureOffice","name":"Rebel Procurement Office"},"techLibrary":{"prop":"imperial.dominion:rbTechLibrary","name":"Rebel Data Archive"},"bathhouse":{"prop":"imperial.dominion:rbBathhouse","name":"Rebel Sanitation Complex"},"waterReclaim":{"prop":"imperial.dominion:rbWaterReclaim","name":"Moisture Reclamation Plant"},"nuclearPlant":{"prop":"imperial.dominion:rbNuclearPlant","name":"Rebel Fusion Plant"},"corpOffice":{"prop":"imperial.dominion:rbCorpOffice","name":"Rebel Commerce Tower"},"barracks":{"prop":"imperial.dominion:rbBarracks","name":"Rebel Barracks"},"quonset":{"prop":"imperial.dominion:rbQuonset","name":"Rebel Barracks Hall"},"armyBarracks":{"prop":"imperial.dominion:rbArmyBarracks","name":"Rebel Barracks Complex"},"clockTower":{"prop":"imperial.dominion:rbClockTower","name":"Rebel Signal Tower"}}};
  // One outfit per faction for both the player's squad and the militia that Request Assistance calls in.
  for (const f of ['empire','trade','rebel']) {
    const o=FACTION_TABLES[f].OUTFITS;
    o['imperial.dominion:stormtrooper']={squad:f==='empire'?['dropnaut']:[]};
    o['imperial.dominion:groundAssault']={squad:f==='empire'?['militia']:[]};
    o['imperial.dominion:b1droid']={squad:f==='trade'?['dropnaut','militia']:[]};
    o['imperial.dominion:rebelTrooper']={squad:f==='rebel'?['dropnaut','militia']:[]};
  }
  const REBEL_PORTRAITS={"m": {"base": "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", "medic": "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", "gunner": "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", "leader": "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"}, "f": {"base": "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", "medic": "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", "gunner": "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", "leader": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAFV0lEQVR4XrVWS2/bRhDemd0lZVKyaLmykiAJWuTp9paegqaHHPrrixQ5pkgD1DWCNEhFxyK5u9xnsVxFkh276SVzEASJnMc33zcz8PyX5+RrGgshfE3/XwoAAISsP5OlhP5/Wuzz9EMIMBghxHvvnXfOhUAAYiQAQIqUUgIk+JAe/g8MroAIAAIJveh7pZ1z3kU3JHzKnUSPlGG+l49GI8aZ954EQq6JcjkAAOheK9FbbWNeQBAxJej9OlKsqndSKMQmH+XVbIoUY5ir7EIARFCyb89bHGzzfAjBGIMYkUmOEBGAWOu6tuva9vDocK/Y885/XgdGFAcjhGht2lX0DgDrfIfEKaX37j04OJhprUMIsQLnhnqCc+7gYPbh76WUkjK68baxbZoA0CstOqG1NsY454zRXddJKe7cuTudVsaYzWux+UMpZrDpdPr+7fuz5Vki2C7HthANv8aMrLMk4Q+kaZo8z1+9eqWUjL2lNMXeIO6cOz09HfAMgLB/sE/8hRjbAM65UTEKxHdtNx6PE/2LoqCUOWcjL0l8JmW9G4BzjoDZKMt41p53jFPGGOCaVRebDLi4efT+3Qfv/dCGgMiU6smahmvNp1ISBdIXAHDWdUY0TQsEkOGt2zcZj853AkBMMNKumrZNZ4xhjCqlu64dSL6l+kZZGNNM4oNdKYCLSkr92AkwaNUY27XR+/37Dx8/Pq7rSA+AxKsIPQAYo62NXVJKee+7rtW2jy+vh0kMjBiVEQPsiiMKNgStNaXs+Pj7qqpms1nSKCL2vbLWUsqkFEJ0lNK6rqWUjDPj+0sDY8Pyi0oOhDHmg78xP9rfn2qtI7hxEMV6pZTWWkSUUrRtyxjrBpk5F6x3sCV8YuBVTU6oVYdVOS7btknNXGMMsWrGGCLywRhjo9GeUgoh2F4PTdraRgqXZ1Ek695oMpkI0W0eSjGklAkrpVTbNpRSrY2UMmo7+EsVbOyzYUcgeB+TpSyQqNj4+jAStNZJfTKaQKTW2gQjUrhuQ1zeBzEXgFWzGuUF5xGQXYhSBQNJKKXUObfZHNfZFeNadsr2dbk3RoTEqzRZ07QYmhwtETE1M8CwEr44rpM565RojNFlOU5D7SJEIIQwxmy3aRRZEtYVFkl54T8gA+zu9PSv+XyRZVnTNNPpNLFuR8NbVmqjeM6v7QGjHHbWRCT+KGiIVHn37i0ANM2qKMbz+dwYk2JsJh0i1sslMJKNsuuOAaSBEQfBEuLAKCtblfFsPJmMxxNCiLWWsUj58/OPUgpC4gRMjWWMNU2zahrKWGJainFJ0kwI0bZNalff91LKsiw55+vuhVBVlbV2tVoxxjiPmcIA41ld96Zf3JoDorVxjKf157wbRtHANgLs2bOfrXXpndPTEyHEt99+N5lMjLGEBM6zly9/e/Pmj6IorLVCiCdPfizLsuu6k5M/y7J88PBR1PDQ4bi6rTn7WNdny6Zd9br33ifpx0GmtZ7Pj/I8L4qyKIoh2biNnz79qa6XXdcxxtq2UUodH/9gjH706HFi14Y6RptOdNX+bJQVqpK97lUvWdu2aeYI0Z2cnCglESljdH9/WlWVcz7Ps6OjxZs3r0OIq+rFi1+FEGVZOOfTKRZzX59FEIJPeK5W54xyymisIKVgrTPGaK0RcSC6TriFELKMz2aHdV1zzr33r1//fvv23dSMdEh+OrtC1PegcCFEPOB290EI8UpIDKGUcZ4zFt0NrQvz+ZGUsu/79P5y+U+e5+nf5ChNkaqqEOMplDRPyKcZmK6dFCO1a8huezIh4mJxY+MrHRac88XixuHhN1mW2LXeATtXXvgXpBMjM7eUMuEAAAAASUVORK5CYII="}};
  function factionOfGame(game){
    const id=String(game?.campaign?.shipClass||'').toLowerCase(),name=String(game?.campaign?.ship?.name||'').toLowerCase();
    if(id==='imperial.dominion:tradeclass'||name==='trade federation core ship')return 'trade';
    if(id==='imperial.dominion:rebelclass'||name==='rebel interregnum cruiser')return 'rebel';
    return 'empire';
  }
  // Make a row hold the wanted values even if the table hands back copies or merges lists: edit lists in place, then fall back to replacing the row.
  function forceRow(live,key,row){
    const cur=live&&live[key];if(!cur||typeof cur!=='object')return;
    for(const [a,b] of Object.entries(row)){
      const same=()=>JSON.stringify(cur[a])===JSON.stringify(b);
      if(same())continue;
      if(Array.isArray(cur[a])&&Array.isArray(b)){try{cur[a].length=0;cur[a].push(...b);}catch(_){}}
      if(!same()){try{cur[a]=b;}catch(_){}}
      if(!same()){try{live[key]=Object.assign({},cur,{[a]:b});}catch(_){}}
    }
  }
  const patchReport={};
  // Droid and Rebel troops speak with their own voice banks (d1-d4, r1-r4) instead of rewriting the Imperial ones.
  // Per-faction voice clips: the game's audio.set(key, entry) rewrites a sound entry, so each squad bark key gets the clip for the current faction.
  const VOICE_FILES={"m":{"contact_1":["trooper-contact.wav",0.95],"contact_2":["trooper-contact.wav",0.95],"contact_3":["trooper-contact.wav",0.95],"reload_1":["trooper-reloading.wav",0.95],"reload_2":["trooper-reloading.wav",0.95],"dry_1":["trooper-dry.wav",0.95],"hit_1":["trooper-hit.wav",0.95],"medic_1":["trooper-medic.wav",0.95],"medic_2":["trooper-medic.wav",0.95],"mandown_1":["trooper-trooper-down.wav",0.95],"mandown_2":["trooper-trooper-down.wav",0.95],"treat_1":["trooper-medic.wav",0.95],"grenade_1":["trooper-incoming-urgent.wav",0.95],"grenade_2":["trooper-incoming-urgent.wav",0.95],"moving_1":["trooper-moving.wav",0.95],"moving_2":["trooper-moving.wav",0.95],"engage_1":["trooper-contact.wav",0.95],"kill_1":["trooper-kill.wav",0.95],"kill_2":["trooper-kill.wav",0.95],"kill_3":["trooper-kill.wav",0.95],"pinned_1":["trooper-seeking-cover.wav",0.95],"pinned_2":["trooper-seeking-cover.wav",0.95],"capture_1":["trooper-affirm.wav",0.95],"lased_1":["trooper-incoming-urgent.wav",0.95],"lased_2":["trooper-incoming-urgent.wav",0.95],"secure_1":["trooper-affirm.wav",0.95],"secure_2":["trooper-affirm.wav",0.95],"extract_1":["trooper-extract.wav",0.95],"lost_1":["trooper-trooper-down.wav",0.95],"incoming_1":["trooper-incoming.wav",0.95],"incoming_2":["trooper-incoming.wav",0.95],"affirm_1":["trooper-affirm.wav",0.95],"charging_1":["trooper-contact.wav",0.95],"charging_2":["trooper-contact.wav",0.95],"suppressing_1":["trooper-suppressing.wav",0.95],"suppressing_2":["trooper-suppressing.wav",0.95],"flare_1":["trooper-incoming.wav",0.95],"lightsout_1":["trooper-seeking-cover.wav",0.95],"garrison_1":["trooper-affirm.wav",0.95],"ungarrison_1":["trooper-moving.wav",0.95],"boarders_1":["trooper-contact.wav",0.95],"shotout_1":["trooper-contact.wav",0.95],"splash_1":["trooper-kill.wav",0.95],"hit_2":["trooper-hit.wav",0.95],"hit_3":["trooper-hit.wav",0.95],"reload_3":["trooper-reloading.wav",0.95],"incoming_3":["trooper-incoming.wav",0.95],"contact_4":["trooper-contact.wav",0.95],"moving_3":["trooper-moving.wav",0.95],"kill_4":["trooper-kill.wav",0.95],"suppressing_3":["trooper-suppressing.wav",0.95],"medic_3":["trooper-medic.wav",0.95],"takingfire_1":["trooper-incoming.wav",0.95],"takingfire_2":["trooper-incoming.wav",0.95],"cover_1":["trooper-seeking-cover.wav",0.95],"cover_2":["trooper-seeking-cover.wav",0.95],"throwback_1":["trooper-incoming-urgent.wav",0.95],"throwback_2":["trooper-incoming-urgent.wav",0.95],"nadeout_1":["trooper-incoming-urgent.wav",0.95],"nadeout_2":["trooper-incoming-urgent.wav",0.95],"pain_1":["trooper-pain.wav",0.95],"pain_2":["trooper-pain.wav",0.95],"wounded_1":["trooper-pain.wav",0.95],"wounded_2":["trooper-pain.wav",0.95],"medcoming_1":["trooper-medic-coming.wav",0.7],"medcoming_2":["trooper-medic-coming.wav",0.7],"blindfire_1":["trooper-suppressing.wav",0.95],"blindfire_2":["trooper-suppressing.wav",0.95],"melee_1":["trooper-contact.wav",0.95],"melee_2":["trooper-contact.wav",0.95],"lastmag_1":["trooper-reloading.wav",0.95],"lastmag_2":["trooper-reloading.wav",0.95],"contact_5":["trooper-contact.wav",0.95],"contact_6":["trooper-contact.wav",0.95],"reload_4":["trooper-reloading.wav",0.95],"reload_5":["trooper-reloading.wav",0.95],"hit_4":["trooper-hit.wav",0.95],"hit_5":["trooper-hit.wav",0.95],"kill_5":["trooper-kill.wav",0.95],"kill_6":["trooper-kill.wav",0.95],"suppressing_4":["trooper-suppressing.wav",0.95],"suppressing_5":["trooper-suppressing.wav",0.95]},"m4":{"incoming_1":["leader-vox-incoming.wav",0.8],"incoming_2":["leader-vox-incoming.wav",0.8],"incoming_3":["leader-vox-incoming.wav",0.8],"mandown_1":["leader-vox-down.wav",0.8],"mandown_2":["leader-vox-down.wav",0.8],"lost_1":["leader-vox-down.wav",0.8],"medic_1":["leader-vox-medic.wav",0.8],"medic_2":["leader-vox-medic.wav",0.8],"medic_3":["leader-vox-medic.wav",0.8],"contact_1":["leader-vox-contact.wav",0.8],"contact_2":["leader-vox-contact.wav",0.8],"contact_3":["leader-vox-contact.wav",0.8],"contact_4":["leader-vox-contact.wav",0.8],"contact_5":["leader-vox-contact.wav",0.8],"contact_6":["leader-vox-contact.wav",0.8],"grenade_1":["leader-vox-incoming-urgent.wav",0.8],"grenade_2":["leader-vox-incoming-urgent.wav",0.8],"nadeout_1":["leader-vox-incoming-urgent.wav",0.8],"nadeout_2":["leader-vox-incoming-urgent.wav",0.8],"throwback_1":["leader-vox-incoming-urgent.wav",0.8],"throwback_2":["leader-vox-incoming-urgent.wav",0.8],"wounded_1":["leader-vox-pain.wav",0.8],"wounded_2":["leader-vox-pain.wav",0.8],"medcoming_1":["leader-vox-medic-coming.wav",0.7],"medcoming_2":["leader-vox-medic-coming.wav",0.7],"pain_1":["leader-vox-pain.wav",0.8],"pain_2":["leader-vox-pain.wav",0.8],"melee_1":["leader-vox-contact.wav",0.8],"melee_2":["leader-vox-contact.wav",0.8],"blindfire_1":["leader-vox-suppressing.wav",0.8],"blindfire_2":["leader-vox-suppressing.wav",0.8],"lastmag_1":["leader-vox-reloading.wav",0.8],"lastmag_2":["leader-vox-reloading.wav",0.8],"kill_1":["leader-vox-kill.wav",0.8],"kill_2":["leader-vox-kill.wav",0.8],"kill_3":["leader-vox-kill.wav",0.8],"kill_4":["leader-vox-kill.wav",0.8],"kill_5":["leader-vox-kill.wav",0.8],"kill_6":["leader-vox-kill.wav",0.8],"extract_1":["leader-vox-extract.wav",0.8],"pinned_1":["leader-vox-seeking-cover.wav",0.8],"pinned_2":["leader-vox-seeking-cover.wav",0.8],"charging_1":["leader-vox-contact.wav",0.8],"charging_2":["leader-vox-contact.wav",0.8],"suppressing_1":["leader-vox-its-them.wav",0.8],"suppressing_2":["leader-vox-its-them.wav",0.8],"suppressing_3":["leader-vox-its-them.wav",0.8],"suppressing_4":["leader-vox-its-them.wav",0.8],"suppressing_5":["leader-vox-its-them.wav",0.8],"flare_1":["leader-vox-incoming.wav",0.8],"lightsout_1":["leader-vox-seeking-cover.wav",0.8],"garrison_1":["leader-vox-affirm.wav",0.8],"ungarrison_1":["leader-vox-moving.wav",0.8],"shotout_1":["leader-vox-contact.wav",0.8],"splash_1":["leader-vox-kill.wav",0.8],"boarders_1":["leader-vox-contact.wav",0.8],"takingfire_1":["leader-vox-incoming.wav",0.8],"takingfire_2":["leader-vox-incoming.wav",0.8],"cover_1":["leader-vox-seeking-cover.wav",0.8],"cover_2":["leader-vox-seeking-cover.wav",0.8],"dry_1":["leader-vox-dry.wav",0.8],"hit_1":["leader-vox-hit.wav",0.8],"hit_2":["leader-vox-hit.wav",0.8],"hit_3":["leader-vox-hit.wav",0.8],"hit_4":["leader-vox-hit.wav",0.8],"hit_5":["leader-vox-hit.wav",0.8],"treat_1":["leader-vox-medic.wav",0.8],"lased_1":["leader-vox-incoming-urgent.wav",0.8],"lased_2":["leader-vox-incoming-urgent.wav",0.8],"reload_1":["leader-vox-reloading.wav",0.8],"reload_2":["leader-vox-reloading.wav",0.8],"reload_3":["leader-vox-reloading.wav",0.8],"reload_4":["leader-vox-reloading.wav",0.8],"reload_5":["leader-vox-reloading.wav",0.8],"secure_1":["leader-vox-affirm.wav",0.8],"secure_2":["leader-vox-affirm.wav",0.8],"engage_1":["leader-vox-its-them.wav",0.8],"moving_1":["leader-vox-moving.wav",0.8],"moving_2":["leader-vox-moving.wav",0.8],"moving_3":["leader-vox-moving.wav",0.8],"affirm_1":["leader-vox-affirm.wav",0.8],"capture_1":["leader-vox-affirm.wav",0.95]}};
  let voiceFilesFor='', voiceSetErrors=0, voiceSetCount=0;
  function applyVoiceFiles(){
    try{
      const au=globalThis.__sys?.audio;
      if(!au||typeof au.set!=='function'||typeof au.sounds!=='function') return;
      if(voiceFilesFor===FACTION) return;
      const have=new Set(au.sounds()); if(!have.has('vo_m1_contact_1')) return;
      const pick=(file,m4)=>{
        if(m4){ const nm=/^leader-vox-(.+)\.wav$/.exec(file)?.[1]; if(!nm) return file;
          return FACTION==='trade'?'sbd-'+nm+'.wav':FACTION==='rebel'?'rebel-m-'+nm+'.wav':file; }
        return FACTION==='trade'?file.replace(/^trooper-/,'droid-'):FACTION==='rebel'?file.replace(/^trooper-(.+)\.wav$/,'rebel-m-$1.wav'):file;
      };
      voiceSetErrors=0; voiceSetCount=0;
      for(const [suf,[file,vol]] of Object.entries(VOICE_FILES.m)) for(const n of [1,2,3]){
        const key='vo_m'+n+'_'+suf; if(!have.has(key)) continue;
        try{ au.set(key,{file:pick(file,false),vol,rate:[1,1]}); voiceSetCount++; }catch(_){ voiceSetErrors++; }
      }
      for(const [suf,[file,vol]] of Object.entries(VOICE_FILES.m4)){
        const key='vo_m4_'+suf; if(!have.has(key)) continue;
        try{ au.set(key,{file:pick(file,true),vol,rate:[1,1]}); voiceSetCount++; }catch(_){ voiceSetErrors++; }
      }
      voiceFilesFor=FACTION;
    }catch(_){}
  }
  setInterval(applyVoiceFiles,1000);
  let playHits=0, playHooked=false, playCalls=0; const playLog=[];
  function hasVoiceKey(k){
    try{
      const now=Date.now();
      if(!voiceKeySet||now-voiceKeyAt>5000){ const l=globalThis.__sys?.audio?.sounds?.(); if(Array.isArray(l)){ voiceKeySet=new Set(l); voiceKeyAt=now; } }
      return !!voiceKeySet&&voiceKeySet.has(k);
    }catch(_){ return false; }
  }
  // The game plays barks by key (vo_m2_contact_1 etc). In Trade and Rebel campaigns, redirect them to the droid / Rebel banks and the dropship pilot to the droid pilot.
  function installPlayHook(){
    try{
      const au=globalThis.__sys?.audio;
      if(!au||typeof au.play!=='function'||au.__idPlayHook) return;
      const orig=au.play;
      au.play=function(e,t){
        try{
          playCalls++; if(typeof e==='string'&&/^vo_/.test(e)){ playLog.push(e); if(playLog.length>6) playLog.shift(); }
          if(typeof e==='string'&&(FACTION==='trade'||FACTION==='rebel')){
            let k=null; const m=/^vo_m([1-4])_(.+)$/.exec(e);
            if(m) k='vo_'+(FACTION==='trade'?'d':'r')+m[1]+'_'+m[2];
            else if(FACTION==='trade'&&/^vo_kestrel_/.test(e)) k='vo_tf'+e.slice(3);
            if(k&&hasVoiceKey(k)){ playHits++; e=k; }
          }
        }catch(_){}
        return orig.apply(this,[e].concat(Array.prototype.slice.call(arguments,1)));
      };
      Object.defineProperty(au,'__idPlayHook',{value:true}); playHooked=true;
    }catch(_){}
  }
  setInterval(installPlayHook,1000);
  // TEMPORARY: small live counter so we can see whether the voice redirect is being used.
  setInterval(()=>{ try{
    let b=document.getElementById('id-hook-box');
    if(!b){ b=document.createElement('div'); b.id='id-hook-box'; b.style.cssText='position:fixed;right:8px;bottom:8px;max-width:600px;z-index:2147483647;background:#000c;color:#9f9;font:11px monospace;padding:3px 6px;pointer-events:none'; (document.body||document.documentElement).appendChild(b); }
    let fi=''; try{ const g=globalThis.__idGame; fi='faction='+FACTION+' applied='+appliedFaction+' shipClass='+(g&&g.campaign&&g.campaign.shipClass)+' ship='+(g&&g.campaign&&g.campaign.ship&&g.campaign.ship.name)+' detect='+(g?factionOfGame(g):'nogame')+'  '; }catch(e){ fi='faction diag err '+e+'  '; }
    b.textContent=fi+'voiceFiles='+voiceFilesFor+' set='+voiceSetCount+' err='+voiceSetErrors+'  voice hook: '+(playHooked?'on':'OFF')+'  calls: '+playCalls+'  redirected: '+playHits+'  last: '+playLog.join(' ');
  }catch(_){} },1000);
  let voiceKeySet=null, voiceKeyAt=0;
  function voiceFor(v){ return v; }   // the game does not know the extra d/r voice ids (it falls back to a generic voice); the m1-m4 keys are re-pointed per faction by applyVoiceFiles instead

  function patchRows(table,rows){
    let t;try{t=api.getTable(table);}catch(_){return;}
    if(!t)return;
    const patch={};
    for(const [key,row] of Object.entries(rows)){
      const cur=t[key];if(!cur||typeof cur!=='object')continue;
      if(Object.keys(row).some(a=>JSON.stringify(cur[a])!==JSON.stringify(row[a])))patch[key]=row;
    }
    if(!Object.keys(patch).length)return;
    for(const [pk,prow] of Object.entries(patch)){   // patchTable takes (table, key, patch), one row at a time
      try{api.patchTable(table,pk,prow);}catch(e){patchReport[table+'.patchTable '+pk]=String(e&&e.message||e);}
    }
    let fresh=null;try{fresh=api.getTable(table);}catch(_){}
    for(const [key,row] of Object.entries(patch)){forceRow(t,key,row);if(fresh&&fresh!==t)forceRow(fresh,key,row);}
    try{
      const check=api.getTable(table);
      for(const [key,row] of Object.entries(patch))for(const [a,b] of Object.entries(row))
        if(JSON.stringify((check[key]||{})[a])!==JSON.stringify(b)){patchReport[table+'.'+key+'.'+a]='did not take';api.warn('Faction table '+table+'.'+key+'.'+a+' did not take');}
    }catch(_){}
  }
  let appliedFaction='';
  function applyFactionTables(){
    const set=FACTION_TABLES[FACTION]||FACTION_TABLES.empire;
    for(const [table,rows] of Object.entries(set)){
      if(table==='CRAFT'){ for(const [k,r] of Object.entries(rows)) patchRows(table,{[k]:r}); }   // one row per call, so a bad row cannot undo the others
      else patchRows(table,rows);
    }
    appliedFaction=FACTION;
  }
  try{
    const syncFaction=game=>{
      globalThis.__idGame=game;
      const f=factionOfGame(game);
      if(f!==FACTION||appliedFaction!==f){FACTION=f;try{applyFactionTables();}catch(error){api.warn('Faction tables: '+(error&&error.message||error));}}
    };
    // init runs as the campaign loads, before the first aircraft model is built; update keeps it in step afterwards.
    api.registerSystem({name:'imperialFactionState',every:.5,init(game){syncFaction(game);},update(game){syncFaction(game);}});
  }catch(error){api.warn('Faction state: '+error);}
  try {
    api.registerSystem({name:'imperialCargoNames',every:.25,update(game){
      const ship=game?.campaign?.ship;
      if(!ship)return;
      const rename=(rec,key='')=>{
        if(!rec||typeof rec!=='object'||typeof rec.name!=='string')return;
        if(!/^cargoShuttle\d*$/i.test(rec.airframe||rec.kind||'')&&!/^fleet:cargoShuttle\d*$/i.test(key))return;
        const m=rec.name.match(/^(?:Cargo shuttle|Shuttle|Imperial Cargo Shuttle)(?:\s+(\d+))?$/i);
        if(rec._idNamed)return;
        if(m){rec.name='Imperial Cargo Shuttle'+(m[1]?' '+m[1]:'');try{Object.defineProperty(rec,'_idNamed',{value:true,enumerable:false,configurable:true,writable:true});}catch(_){}}
      };
      for(const [key,rec] of Object.entries(ship.craft||{}))rename(rec,key);
      for(const rec of Object.values(ship.craft?.wing||{}))rename(rec);
      for(const mirror of [ship.hub?.craft,game.ship?.hub?.craft])
        for(const [key,rec] of Object.entries(mirror||{}))rename(rec,key);
    }});
  } catch (_) {}

  // Keep native aircraft callsigns and English UI labels consistent.
  function imperialAircraftText0(value) {
    if (typeof value !== 'string') return value;
    return value
      .replace(/\bPicket Walker\b/g,'AT-ST')
      .replace(/\bPICKET WALKER\b/g,'AT-ST')
      .replace(/\bBastion Walker\b/g,'AT-AT')
      .replace(/\bBASTION WALKER\b/g,'AT-AT')
      .replace(/(?<!Imperial )\bCargo shuttles\b/gi, 'Imperial Cargo Shuttles')
      .replace(/(?<!Imperial )\bCargo shuttle\b/gi, 'Imperial Cargo Shuttle')
      .replace(/\bKestrels\b/g, FACTION==='trade'?'Federation Transports':FACTION==='rebel'?'Rebel Landers':'Imperial Shuttles')
      .replace(/\bKESTRELS\b/g, FACTION==='trade'?'FEDERATION TRANSPORTS':FACTION==='rebel'?'REBEL LANDERS':'IMPERIAL SHUTTLES')
      .replace(/\bKestrel\b(?!\s+Light\b)/g, FACTION==='trade'?'Federation Transport':FACTION==='rebel'?'Rebel Lander':'Imperial Shuttle')
      .replace(/\bKESTREL\b(?!\s+LIGHT\b)/g, FACTION==='trade'?'FEDERATION TRANSPORT':FACTION==='rebel'?'REBEL LANDER':'IMPERIAL SHUTTLE')
      .replace(/\bImperial Shuttle(s?)\b/g, (m,p)=>FACTION==='trade'?'Federation Transport'+p:FACTION==='rebel'?'Rebel Lander'+p:m)
      .replace(/\bIMPERIAL SHUTTLE(S?)\b/g, (m,p)=>FACTION==='trade'?'FEDERATION TRANSPORT'+p:FACTION==='rebel'?'REBEL LANDER'+p:m)
      .replace(/\bTIE Fighter(s?)\b/g, (m,p)=>FACTION==='trade'?'Droid Fighter'+p:FACTION==='rebel'?'X-wing'+p:m)
      .replace(/\bTIE FIGHTER(S?)\b/g, (m,p)=>FACTION==='trade'?'DROID FIGHTER'+p:FACTION==='rebel'?'X-WING'+p:m)
      .replace(/\bKite\b/g, FACTION==='trade'?'Droid Fighter':FACTION==='rebel'?'X-wing':'TIE Fighter')
      .replace(/\bKITE\b/g, FACTION==='trade'?'DROID FIGHTER':FACTION==='rebel'?'X-WING':'TIE FIGHTER');
  }
  // Colony needs and morale text name the vanilla buildings; show the Imperial names instead.
  const LABELS=[
    [/\bwash ?house(s?)\b/gi,'Sanitation Block','Sanitation Blocks'],
    [/\bmeeting hall(s?)\b/gi,'Assembly Hall','Assembly Halls'],
    [/\bschool ?house(s?)\b/gi,'Academy','Academies'],
    [/\bclinic(s?)\b/gi,'Medical Centre','Medical Centres'],
    [/\bcanteen(s?)\b/gi,'Mess Hall','Mess Halls'],
    [/\btrade post(s?)\b/gi,'Quartermaster','Quartermasters'],
    [/\bgeneral store(s?)\b/gi,'Commissary','Commissaries'],
    [/\blabou?r exchange(s?)\b/gi,'Labour Bureau','Labour Bureaus']
  ];
  const fitCase=(m,r)=>/[A-Z]/.test(m)&&m===m.toUpperCase()&&m.length>3?r.toUpperCase():/^[A-Z]/.test(m)?r:r.toLowerCase();
  function imperialBuildingLabels(value) {
    if (typeof value !== 'string' || value.length>400) return value;
    let t=value;
    t=t.replace(/\brestaurants?(\s*(?:&|and)\s*)caf[eé]s?\b/gi,(m,c)=>fitCase(m,"Officers' clubs")+c+fitCase(m.slice(-5),'cafes'));
    t=t.replace(/\bbars(,\s*parks\s*(?:&|and)\s*plazas)\b/gi,(m,rest)=>fitCase(m,'Cantinas')+rest);
    for(const [rx,one,many] of LABELS) t=t.replace(rx,(m,pl)=>fitCase(m,pl?many:one));
    return t;
  }
  function imperialAircraftText(value) { return imperialBuildingLabels(imperialAircraftText0(value)); }
  try {
    api.registerSystem({name:'imperialAircraftNames', every:0.25, update(game) {
      const ship = game?.campaign?.ship;
      if (!ship) return;
      const wing = ship.craft?.wing;
      const mirrors = [ship.hub?.craft, game.ship?.hub?.craft];
      const renameRecord = rec => {
        if (!rec || typeof rec !== 'object' || typeof rec.name !== 'string') return;
        if (rec._idNamed) return;
        if (/^Kite(?:\s+\d+)?$/.test(rec.name) ||
            /^Kestrel(?:\s+\d+)?$/.test(rec.name)) { rec.name = imperialAircraftText(rec.name); try { Object.defineProperty(rec,'_idNamed',{value:true,enumerable:false,configurable:true,writable:true}); } catch (_) {} }
      };
      for (const rec of Object.values(wing || {})) renameRecord(rec);
      for (const mirror of mirrors) {
        for (const rec of Object.values(mirror || {})) renameRecord(rec);
      }
    }});
  } catch (_) {}
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      const ignored = 'script,style,textarea,input,[contenteditable="true"]';
      const updateText = node => {
        if (node.parentElement?.closest(ignored)) return;
        const old = node.nodeValue, next = imperialAircraftText(old);
        if (next !== old) node.nodeValue = next;
      };
      const updateAttrs = el => {
        if (el.closest(ignored)) return;
        for (const attr of ['title','data-tip','aria-label']) {
          const old = el.getAttribute(attr);
          const next = imperialAircraftText(old);
          if (next !== old) el.setAttribute(attr, next);
        }
      };
      const scan = node => {
        if (node.nodeType === 3) { updateText(node); return; }
        if (node.nodeType !== 1 || node.closest(ignored)) return;
        updateAttrs(node);
        node.querySelectorAll('[title],[data-tip],[aria-label]').forEach(updateAttrs);
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) updateText(walker.currentNode);
      };
      scan(document.documentElement);
      new MutationObserver(records => {
        for (const rec of records) {
          if (rec.type === 'characterData') updateText(rec.target);
          else if (rec.type === 'attributes') updateAttrs(rec.target);
          else rec.addedNodes.forEach(scan);
        }
      }).observe(document.documentElement, {subtree:true, childList:true,
        characterData:true, attributes:true, attributeFilter:['title','data-tip','aria-label']});
    }
  } catch (_) {}



  // Vehicle-deck cards are static game PNGs. Substitute matching model renders.
  try {
    const cardArt = {"kestrel":{"top":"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","side":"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","iso":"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"},"fighter":{"top":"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","side":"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","iso":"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"},"gunship":{"top":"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","side":"iVBORw0KGgoAAAANSUhEUgAAAPAAAAC0CAYAAACqnKHoAAAF/klEQVR4nO3d/2sUdx7H8f4N/l44rq2UUgv19OjhtaZJbTAmVmNiWk3SVqNJrWkatUa9O7N6J3rgFc5CQSgUCoX7L/KnzTHTbFinm81ssu77M9nHA14oflmSXZ/sZHY2vvIKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD9N3xqamj41FQjX+uvrz95NrT+5Flj+78J9EVrpJvL8h0bGd/akWMj2fqTZ8Vu/u1fW1taWRMx9MNOkb53fLQI9cKlr7OpiwvZ6em57Iulb4tQF7+5vd0EDL1SinQjj/T46JnfRTp6eqabSAUML0s50uYhbx5p/myaR5pvD5Fuu6WVtSz684dayU8etex3kS5/94+eh9pp0fcH1EpEpAKGHokOtryvvr0zFH2fQG1EB9tmTmRBVYvf3N5IIFoBw27kwSQQ7daWVtY2ou8TSNqrbxxqvPrGoSzf8NhkeLSlgJ3IgqbVOw+GVu88aLRuevbKxugnM1m+mfnF8GjLK3+8QXMyjXib/xizTosOtryV2+sdP94+zdfixKtjwMu3/h4dr4BJQx0Dvn5TwFCoEnAeTHS0AoY26hhwfiZawFDTgBd/OxMdPQETr0rAK7fvhwdb3oVL10M3eXFhY2T8fKO86MeTAVMl4NUET2Sdn1/MRsbPJ7fox5MBs1PA03NXs798OBYebHn5x/XRxExyi3482Wee//xro9OePnu+8ejpD9l2W7v/KH8LX3br3sPwaMvPwNGxtttO93cf5gqx/eT5z79mvVjj8ffh0bbu86sr4bFuE3D0fB2+n+zXgPOXkqJjbbfX3j5abP7qsoDprN0bEcrrdHjcze6uPw6PtrzoWDsFPDW70JP7vdvdf/SfDW/kqImqZ5B7tehgyxufms8+HJtKas2AxyYvRr9O7TXw1A16wOcuLmQfjJ5JagKmMgFfDg+2vD++9adiJ89eiI7spW3zpcVGyxxS70a/A07tksoUA/7Dm+8WO3nms/DQXtaGP7mQHTh4uNjBIx+8sPyagVLcnq23M+gB52eio4MdxIA/W1guIt5pp85/UTxbt27+6kr5JNvgPnvXOeArs19ml05OFPt64mx2a3L6hVW9nehgBzHgXi6PvPnMHd1T3/U74NUefh2chzv3+mvFVg69nT04euSFtf7ZuYXl4nC5uV6Elv9/Tu+fON2zNW/3nT8fLzY8dq64WqybRcdUdc1n4PzHvd5W6+F4dE99l2rA12/cyVa/u7e1x0//m/30y//Cd+/Bv7NPv7xW7PT0bDbz+VLP1rzdvdzGjbsPu1pUwK3RlVc+jN7pts7OLW4cOHi4ceDg4cE7lBZwd3v8/Y/ZzXv/7Ho3El2KAe+0NnEP7kmuiICvrd7dOeLrN5IM+MkuA0414joG3Lr8tvIrx/by5o3oBvckIuDmiaw85PznzTV/f/LT+W13+avVXQcUvehY2618hne3iww4v/xzL9d+Rze4JxEB7zQB92+br7nueREBNw+hBZxAtAIWsIB3QcACFnCNCVjAAq4xAQs4IuDWSynfOvbxrk9gCTjBgDttYe1h9vHkbPbmO0fb7v2Rsa2dGD+XTUzN1m4jY2eLjU/Ndn0lVreLCrhq3J0C71XAbT6f+ry0lAd8+drNnr2c0I8dPzGxbcD7Yb2Kqp/r9WNc5RBcwJsBN7/ta1327ntD4ZEJ+OWum2dsAQs4qUXfvylMwBUJOL1F378pTMAV1THgo389UUS8Xxd9/6YwAVdUx4Bt/0/AFQnYUpyAKxKwpTgBVyRgS3F9DrhR229xK2BLcd0EPPBv6BewpTb/z1JFArYUF91FbQjYUlx0F7Wy+YV7+INm1lx0E7UiYEtt0U3UioAttUU3USsCttQW3UStCNhSW3QTtSJgS23RTdSKgC21RTdRKwK21BbdRK0I2FJbdBO1kr/7os07MszCFt0EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAt/B+UyFthQyYUegAAAABJRU5ErkJggg==","iso":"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"},"cargoshuttle":{"top":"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","side":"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","iso":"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"}};
    const cardArtF = {trade:{kestrel:{"top": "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", "side": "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", "iso": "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"},fighter:{"top": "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", "side": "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", "iso": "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"}},rebel:{kestrel:{"top": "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", "side": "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", "iso": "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"},fighter:{"top": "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", "side": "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", "iso": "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"}}};    function cardArtFor(src) {
      if (typeof src !== 'string' || src.indexOf('vdeck/') < 0) return null;
      const match = src.match(/(?:^|\/)vdeck\/(kestrel|fighter|gunship|cargoShuttle)(?:\d+)?-(top|side|iso)\.png(?:[?#].*)?$/i);
      const kind = match && match[1].toLowerCase();
      const data = match && ((cardArtF[FACTION]||{})[kind]?.[match[2].toLowerCase()] || cardArt[kind]?.[match[2].toLowerCase()]);
      return data ? 'data:image/png;base64,'+data : null;
    }
    function refreshAircraftCards() {
      for (const img of document.querySelectorAll('img[src*="vdeck/"]')) {
        const swapped = cardArtFor(img.getAttribute('src') || '');
        if (swapped) img.setAttribute('src',swapped);
      }
      for (const img of document.querySelectorAll('img[data-id-card]')) {
        const swapped = cardArtFor(img.getAttribute('data-id-card'));
        if (swapped && img.getAttribute('src')!==swapped) img.setAttribute('src',swapped);
      }
    }
    let cardFaction = FACTION;
    setInterval(()=>{ if (cardFaction!==FACTION) { cardFaction=FACTION; try{refreshAircraftCards();}catch(_){} } }, 500);
    // Swap at the moment the game sets the picture, so the original never paints.
    try {
      const desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
      if (desc?.set && !HTMLImageElement.prototype.__idCardHook) {
        Object.defineProperty(HTMLImageElement.prototype,'src',{
          configurable:true, enumerable:desc.enumerable, get:desc.get,
          set(value) { const sw=cardArtFor(value); if(sw){try{this.setAttribute('data-id-card',value);}catch(_){}} desc.set.call(this, sw || value); }
        });
        const nativeSet = Element.prototype.setAttribute;
        Element.prototype.setAttribute = function(name, value) {
          if (this instanceof HTMLImageElement && String(name).toLowerCase()==='src') { const sw=cardArtFor(value); if(sw){ nativeSet.call(this,'data-id-card',value); value=sw; } }
          return nativeSet.call(this, name, value);
        };
        Object.defineProperty(HTMLImageElement.prototype,'__idCardHook',{value:true});
      }
    } catch (_) {}
    if (typeof document !== 'undefined' && document.documentElement) {
      let queued = false;
      const schedule = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; refreshAircraftCards(); });
      };
      new MutationObserver(() => { refreshAircraftCards(); schedule(); }).observe(document.documentElement, {
        subtree:true, childList:true, attributes:true, attributeFilter:['src']
      });
      schedule();
    }
  } catch (error) { api.warn('Imperial aircraft cards: '+error); }


  // Star Wars building descriptions: put an Imperial line in front of the game's own stats text.
  try {
    const DESC={"corpOffice":"Imperial commerce tower with a landspeeder forecourt","barracks":"Imperial barracks under the Imperial banner","quonset":"Imperial barracks hall under the Imperial banner","armyBarracks":"Imperial barracks complex with side wings","barrier":"Durasteel blast barrier","wall":"Reinforced durasteel wall","watchtower":"Garrison watchtower with a wide sensor sweep","floodlight":"Imperial floodlight pylon","lampPost":"Imperial perimeter lamp","fence":"Durasteel perimeter fence","generator":"Compact fusion generator for the outpost","battery":"Imperial power cell bank","solarField":"Solar collector array, standard Imperial issue","container":"Stamped Imperial cargo container","tent":"Prefab Imperial shelter","medTent":"Imperial field medical station","repairBay":"Imperial repair bay for the garrison's machines","workshop":"Imperial workshop for fabrication and repairs","commsUplink":"Imperial comms uplink to the fleet","storehouse":"Imperial supply depot","ammoDepot":"Armoured munitions bunker","fuelDepot":"Imperial fuel depot","landingPad":"Imperial landing pad for shuttle arrivals","militiaPost":"Imperial guard post for the garrison","housing":"Imperial barracks block","residence":"Imperial residence block","apartmentBlock":"Imperial habitation tower","tenement":"Imperial habitation spire","colonyHall":"Imperial administration hall, seat of the governor","clinic":"Imperial medical centre","hospital":"Imperial hospital complex with full medical staff","canteen":"Imperial mess hall for the garrison","schoolhouse":"Imperial academy, loyalty and discipline taught here","meetingHall":"Imperial assembly hall for official gatherings","researchLab":"Imperial research laboratory","cargoTerminal":"Imperial cargo terminal for shuttle freight","library":"Imperial archive of records and holotapes","officeBlock":"Imperial office block, Empire bureaucracy at work","tradePost":"Imperial quartermaster's trading post","waterTower":"Moisture reclamation tower","waterPump":"Imperial pump station","powerStation":"Imperial power station","geoPlant":"Geothermal plant tapping the planet's heat","restaurant":"Officers' club, reserved for the Imperial command","bar":"Garrison cantina where off-duty troops unwind","generalStore":"Imperial commissary for rations and kit","bakery":"Imperial ration processing","washHouse":"Imperial sanitation block","repairShop":"Imperial maintenance shop","granary":"Imperial ration silo house","habitat":"Imperial habitat module","greenhouse":"Imperial hydroponics bay","shipPad":"Imperial ship pad for shuttles and landing craft","mulePad":"Imperial supply pad for cargo drops","musterYard":"Imperial muster yard where troops assemble","revitYard":"Imperial revitalisation yard","shopRow":"Imperial commissary row","marketHall":"Imperial trade hall","marketExchange":"Imperial exchange hall for credits and cargo","marketStalls":"Imperial supply stalls","foodStall":"Imperial ration kiosk","cafe":"Officers' cafe for the Imperial command","theatre":"Imperial auditorium for official broadcasts","artisanWorkshop":"Imperial fabrication shop","civicWorks":"Imperial fabricator for civil works","reclaimWorks":"Imperial reclamation works, nothing is wasted","townFoundry":"Imperial foundry forging durasteel","utilityPlant":"Imperial utility plant","procureOffice":"Imperial procurement office","techLibrary":"Imperial data archive","bathhouse":"Imperial sanitation complex","waterReclaim":"Moisture reclamation plant","nuclearPlant":"Imperial fusion plant, the Empire's power at scale","clockTower":"Imperial signal tower","habBlock":"Imperial worker hab block","habPodRow":"Imperial hab pod row, armoured sleeping pods","diner":"Garrison diner for off-duty troops","foodHall":"Imperial mess complex serving the whole base","noodleBar":"Imperial noodle bar, a quick meal between shifts","grillPit":"Garrison grill under an Imperial canopy","containerFlats":"Imperial trooper flats, stacked quarters","terraceRow":"Imperial quarters row","apartmentTower":"Imperial hab tower","highRise":"Imperial high-rise habs","laborExchange":"Imperial labour bureau, assigns the garrison's workforce","barterExchange":"Imperial barter exchange, goods traded at Imperial rates","policeStation":"Imperial security post. Keeps order with armed patrols under the red banner","govOffice":"Imperial governor's office. Seat of local authority, flanked by banners","academy":"Imperial military academy. Officers and loyal troops are trained here","motorPool":"Imperial motor pool for the garrison's vehicle line"};
    const applyDescriptions=()=>{
      let table; try { table=api.getTable('BUILDABLES'); } catch (_) { return false; }
      if(!table) return false;
      const patch={};
      for(const [key,line] of Object.entries(DESC)) {
        const row=table[key]; if(!row || typeof row!=='object') continue;
        const old=typeof row.info==='string'?row.info:'';
        if(old.startsWith(line)) continue;
        patch[key]={info:old?line+'. '+old.charAt(0).toUpperCase()+old.slice(1):line};
      }
      const keys=Object.keys(patch); if(!keys.length) return true;
      try { api.patchTable('BUILDABLES',patch); } catch (_) {}
      for(const key of keys) { // fall back to direct edit if the patch did not take
        const row=table[key]; if(row && row.info!==patch[key].info) { try { row.info=patch[key].info; } catch (_) {} }
      }
      return true;
    };
    applyDescriptions();
    let descTries=0;
    api.registerSystem({name:'imperialBuildingText',every:2,update() { if(descTries<6) { descTries++; applyDescriptions(); } }});
  } catch(error) { api.warn('Imperial building text: '+error); }


  // Imperial Shuttle wings: split the baked wing panels off the hull and fold them by altitude.
  try {
    const wingState=new WeakMap();
    let wingGame=null;
    const OPEN=1.75; // radians the wings swing out from folded-up
    function splitWings(mesh) {
      const geo=mesh.geometry, pos=geo?.attributes?.position;
      if(!pos || Array.isArray(mesh.material) || !mesh.parent) return null;
      const names=Object.keys(geo.attributes), idx=geo.index, n=idx?idx.count:pos.count;
      const buckets={body:[],left:[],right:[]};
      for(let i=0;i<n;i+=3) {
        const t=[0,1,2].map(k=>idx?idx.getX(i+k):i+k);
        const zs=t.map(v=>pos.getZ(v));
        const minAbs=Math.min(...zs.map(Math.abs));
        const side=minAbs>3.58 ? (zs[0]>0?'right':'left') : 'body';
        buckets[side].push(t);
      }
      if(!buckets.left.length || !buckets.right.length) return null;
      const make=(tris,offset)=>{
        const g=new geo.constructor();
        for(const name of names) {
          const a=geo.attributes[name], size=a.itemSize, out=new Float32Array(tris.length*3*size);
          let o=0;
          for(const tri of tris) for(const v of tri) {
            for(let c=0;c<size;c++) out[o++]=c===0&&name==='position'&&offset?a.getX(v)-offset[0]:c===1&&name==='position'&&offset?a.getY(v)-offset[1]:c===2&&name==='position'&&offset?a.getZ(v)-offset[2]:(c===0?a.getX(v):c===1?a.getY(v):c===2?a.getZ(v):a.getW(v));
          }
          g.setAttribute(name,new a.constructor(out,size));
        }
        g.computeBoundingSphere();
        return g;
      };
      const hinge=tris=>{ let y=Infinity,zin=Infinity,sign=1; for(const tri of tris) for(const v of tri){ y=Math.min(y,pos.getY(v)); const z=pos.getZ(v); if(Math.abs(z)<zin){zin=Math.abs(z);sign=z>=0?1:-1;} } return [0,y,sign*zin]; };
      const out={wings:[]};
      for(const side of ['left','right']) {
        const h=hinge(buckets[side]);
        const wing=new mesh.constructor(make(buckets[side],h),mesh.material);
        wing.frustumCulled=false; wing.castShadow=mesh.castShadow; wing.receiveShadow=mesh.receiveShadow; wing.renderOrder=mesh.renderOrder;
        const pivot=new mesh.parent.constructor();
        pivot.position.set(...h);
        pivot.add(wing);
        pivot.userData.sign=h[2]>=0?1:-1;
        out.wings.push({pivot,wing,sign:h[2]>=0?1:-1});
      }
      const holder=new mesh.parent.constructor();
      holder.position.copy(mesh.position); holder.quaternion.copy(mesh.quaternion); holder.scale.copy(mesh.scale);
      for(const w of out.wings) holder.add(w.pivot);
      mesh.parent.add(holder);
      mesh.geometry=make(buckets.body,null); mesh.frustumCulled=false;
      holder.userData.idWings=true;
      out.holder=holder; out.mesh=mesh;
      return out;
    }
    function findShuttleMesh(root) {
      let found=null;
      root.traverse?.(o=>{ if(!found && o.isMesh && o.name==='prop:imperial.dominion:kestrelShuttle') found=o; });
      return found;
    }
    const smooth=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
    function wingsFor(root) {
      let st=wingState.get(root);
      if(st!==undefined) return st;
      let holder=null;
      root.traverse?.(o=>{ if(!holder && o.userData?.idWings) holder=o; });
      const mesh=findShuttleMesh(root);
      if(!mesh) return undefined;
      if(holder) st={wings:holder.children.map(pv=>({pivot:pv,wing:pv.children[0],sign:pv.userData.sign||1})),mesh};
      else { try { st=splitWings(mesh) || false; } catch(e) { st=false; api.warn('Imperial wing split: '+e); } }
      wingState.set(root,st);
      return st;
    }
    function tickWings() {
      requestAnimationFrame(tickWings);
      const roots=[];
      if(wingGame?.ship?.g) roots.push(wingGame.ship.g);
      for(const r of (globalThis.__imperialShuttleRoots||[])) roots.push(r);
      for(const root of roots) {
        if(!root || !root.visible) continue;
        if(root===wingGame?.ship?.g) {
          try {
            if(!root.userData) root.userData={};
            if(!root.userData.idRear && globalThis.__imperialRig) { const rr=globalThis.__imperialRig(root); if(rr&&rr.ramp&&rr.panel) root.userData.idRear=rr; }
            const rr=root.userData.idRear;
            if(rr) rr.panel.visible = rr.ramp.rotation.x < 1.2;
          } catch(_) {}
        }
        const st=wingsFor(root);
        if(!st) continue;
        const open=smooth(3,11,root.position?.y ?? 0);
        for(const w of st.wings) { w.pivot.rotation.x=w.sign*OPEN*open; if(w.wing && st.mesh && w.wing.material!==st.mesh.material) w.wing.material=st.mesh.material; }
      }
    }
    api.registerSystem({name:'imperialShuttleWings',every:.5,update(game) { if(!wingGame) { wingGame=game; requestAnimationFrame(tickWings); } else wingGame=game; }});
  } catch(error) { api.warn('Imperial shuttle wings: '+error); }


  // Outer Rim starport pad: repaint the founding pad's tile in the game's decal atlas (neutral, non-Imperial).
  try {
    function paintOuterRimPad(ctx,x0,y0,S){
      ctx.save();ctx.translate(x0,y0);const k=S/256,c=128*k;ctx.scale(k,k);
      ctx.clearRect(0,0,256,256);
      ctx.lineCap='butt';ctx.lineJoin='miter';
      const cream='#e6dcc0',amber='#d9962c',teal='#4fb6c4',dark='rgba(20,22,24,.55)';
      // soft bed so the marks read on the paving
      ctx.fillStyle='rgba(18,20,22,.35)';ctx.beginPath();ctx.arc(128,128,106,0,7);ctx.fill();
      // hexagon docking-bay outline
      const hex=(r,w,col)=>{ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;const x=128+Math.cos(a)*r,y=128+Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();};
      hex(116,6,cream);hex(106,2.5,teal);
      // amber hazard dashes on the outer ring
      ctx.strokeStyle=amber;ctx.lineWidth=7;ctx.setLineDash([16,10]);ctx.beginPath();ctx.arc(128,128,94,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
      // inner ring with tick marks
      ctx.strokeStyle=cream;ctx.lineWidth=6;ctx.beginPath();ctx.arc(128,128,76,0,Math.PI*2);ctx.stroke();
      ctx.lineWidth=4;for(let i=0;i<24;i++){const a=i*Math.PI/12,r1=64,r2=i%6?69:60;ctx.beginPath();ctx.moveTo(128+Math.cos(a)*r1,128+Math.sin(a)*r1);ctx.lineTo(128+Math.cos(a)*r2,128+Math.sin(a)*r2);ctx.stroke();}
      // inward chevrons at the four sides of the hex
      ctx.fillStyle=teal;for(let i=0;i<4;i++){ctx.save();ctx.translate(128,128);ctx.rotate(i*Math.PI/2);ctx.beginPath();ctx.moveTo(0,-112);ctx.lineTo(13,-98);ctx.lineTo(5,-98);ctx.lineTo(0,-104);ctx.lineTo(-5,-98);ctx.lineTo(-13,-98);ctx.closePath();ctx.fill();ctx.restore();}
      // central landing glyph: bold H with a teal diamond on the crossbar
      ctx.fillStyle=cream;ctx.fillRect(98,88,15,80);ctx.fillRect(143,88,15,80);ctx.fillRect(98,121,60,14);
      ctx.fillStyle=teal;ctx.beginPath();ctx.moveTo(128,114);ctx.lineTo(139,128);ctx.lineTo(128,142);ctx.lineTo(117,128);ctx.closePath();ctx.fill();
      // weathering: chips and scuffs
      ctx.globalCompositeOperation='destination-out';
      let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
      for(let i=0;i<260;i++){ctx.globalAlpha=.25+rnd()*.5;const a=rnd()*6.283,r=Math.sqrt(rnd())*118;ctx.fillRect(128+Math.cos(a)*r,128+Math.sin(a)*r,1+rnd()*3,1+rnd()*2.5);}
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      ctx.restore();
    }
    const padDone=new WeakSet();
    api.registerSystem({name:'imperialOuterRimPad',every:1,update(game){
      try{
        const root=game?.scene;if(!root||typeof root.traverse!=='function')return;
        root.traverse(o=>{
          if(o.name!=='lz:decals'||padDone.has(o))return;
          const tex=o.material&&o.material.map,img=tex&&tex.image;
          if(!img||!img.width)return;
          padDone.add(o);
          const W=img.width,H=img.height,cv=document.createElement('canvas');cv.width=W;cv.height=H;
          const ctx=cv.getContext('2d');ctx.drawImage(img,0,0);
          paintOuterRimPad(ctx,W*.25,H*.25,W*.25);
          tex.image=cv;tex.needsUpdate=true;
        });
      }catch(error){api.warn('Outer Rim pad: '+error);}
    }});
  } catch(error) { api.warn('Outer Rim pad setup: '+error); }


  // Star Wars style serial names for the Dropnauts (UKM-974, RR-666, AM-760, CR561).
  try {
    const SERIAL=/^[A-Z]{2,3}-?\d{3}$/;
    const DROID_SERIAL=/^[A-Z]-\d{4}$/;   // Trade Federation droids: one letter, then four digits (B-4821)
    const isSerialName=n=>FACTION==='trade'?DROID_SERIAL.test(n):SERIAL.test(n)||DROID_SERIAL.test(n);
    const LETTERS='ABCDEFGHIJKLMNOPRSTUVWY';
    const used=new Set();
    const hash=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
    function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t)^t)>>>0;return((t^(t>>>14))>>>0)/4294967296;};}
    function serialFor(seedStr,fac,pure){
      fac=fac||FACTION;
      if(fac==='trade'){
        for(let salt=0;salt<80;salt++){
          const r=rng(hash(seedStr+'#d'+salt));
          const s='BBBBCDKMRTXZ'[Math.floor(r()*12)]+'-'+String(1000+Math.floor(r()*9000));
          if(pure){return s;}
          if(!used.has(s)){used.add(s);return s;}
        }
        return 'B-'+(1000+Math.floor(Math.random()*9000));
      }
      for(let salt=0;salt<50;salt++){
        const r=rng(hash(seedStr+'#'+salt));
        const n=r()<.55?3:2;let code='';
        for(let i=0;i<n;i++)code+=LETTERS[Math.floor(r()*LETTERS.length)];
        const num=String(100+Math.floor(r()*900));
        const s=code+(r()<.85?'-':'')+num;
        if(pure)return s;
        if(!used.has(s)){used.add(s);return s;}
      }
      return 'XX-'+(100+Math.floor(Math.random()*900));
    }
    const isDropnaut=o=>o&&typeof o==='object'&&typeof o.name==='string'&&o.look&&o.look.kind==='dropnaut';
    function collect(game){
      const found=new Set();
      for(const u of game.squad||[])if(u&&typeof u.name==='string')found.add(u);
      for(const u of game.units||[])if(isDropnaut(u))found.add(u);
      const seen=new Set();let budget=40000;
      const walk=(o,depth)=>{
        if(!o||typeof o!=='object'||seen.has(o)||depth>7||budget--<=0)return;
        seen.add(o);
        if(isDropnaut(o))found.add(o);
        if(Array.isArray(o)){for(const v of o)walk(v,depth+1);return;}
        for(const k of Object.keys(o)){
          if(k==='scene'||k==='nav'||k==='mesh'||k==='body'||k==='g')continue;
          const v=o[k];if(v&&typeof v==='object')walk(v,depth+1);
        }
      };
      try{walk(game.campaign,0);}catch(_){}
      return found;
    }
    function renameAll(game){
      if(FACTION==='rebel')return;   // Rebels keep ordinary names
      for(const o of collect(game)) if(isSerialName(o.name)) used.add(o.name);
      const map=new Map();
      for(const o of collect(game)){
        const old=o.name;
        if(typeof old!=='string'||!old||isSerialName(old))continue;
        if(!map.has(old))map.set(old,serialFor(old));
        o.name=map.get(old);
        if(typeof o.first==='string')o.first=o.name;
        if('last' in o&&typeof o.last==='string')o.last='';
      }
      if(!map.size)return;
      // Other records that point at the same crew member by name.
      const seen=new Set();let budget=40000;
      const walk=(o,depth)=>{
        if(!o||typeof o!=='object'||seen.has(o)||depth>7||budget--<=0)return;
        seen.add(o);
        if(Array.isArray(o)){for(let i=0;i<o.length;i++){const v=o[i];if(typeof v==='string'&&map.has(v))o[i]=map.get(v);else walk(v,depth+1);}return;}
        for(const k of Object.keys(o)){
          if(k==='scene'||k==='nav'||k==='mesh'||k==='body'||k==='g')continue;
          const v=o[k];
          if(typeof v==='string'){if(/^(name|by|who|crew|leader|killedBy|owner|pilot|driver)$/i.test(k)&&map.has(v))o[k]=map.get(v);}
          else if(v&&typeof v==='object')walk(v,depth+1);
        }
      };
      try{walk(game.campaign,0);}catch(_){}
    }
    api.registerSystem({name:'imperialSerialNames',every:1,update(game){try{renameAll(game);}catch(error){api.warn('Serial names: '+(error&&error.message||error));}}});
    globalThis.__imperialSerialFor=serialFor;
  } catch(error) { api.warn('Serial names setup: '+error); }


  // Medic troopers: a red helmet stripe, red shoulder plate and a medical-symbol backpack on top of the outfit.
  try {
    const medicLooks=new WeakMap();
    function clearMedic(unit){
      const st=medicLooks.get(unit);if(!st)return;
      try{st.group.parent&&st.group.parent.remove(st.group);}catch(_){}
      for(const m of st.materials)m.dispose&&m.dispose();for(const g of st.geometries)g.dispose&&g.dispose();
      medicLooks.delete(unit);
    }
    function applyMedic(unit,kind){
      const body=unit.body,upper=body&&body.upper;
      if(!upper||!upper.constructor)return;
      const prior=medicLooks.get(unit);
      if(prior&&prior.kind===kind&&prior.group.parent===upper)return;
      if(prior)clearMedic(unit);
      let sample;upper.traverse(o=>{if(!sample&&o.isMesh&&o.geometry&&o.geometry.attributes&&o.geometry.attributes.position&&o.material&&o.material.clone)sample=o;});
      if(!sample)return;
      const group=new upper.constructor(),materials=[],geometries=[],pal={};
      const mat=hex=>pal[hex]||(pal[hex]=(()=>{const m=sample.material.clone();m.color&&m.color.setHex(hex);m.map=null;m.vertexColors=false;m.needsUpdate=true;materials.push(m);return m;})());
      const buckets=new Map();
      const shape=(pts,idx,hex)=>{
        let bk=buckets.get(hex);if(!bk){bk={v:[]};buckets.set(hex,bk);}
        for(const i of idx)bk.v.push(...pts[i]);
      };
      const finish=()=>{
        for(const [hex,bk] of buckets){
          const geo=sample.geometry.clone();for(const k of Object.keys(geo.attributes))geo.deleteAttribute(k);geo.setIndex(null);
          geo.setAttribute('position',new sample.geometry.attributes.position.constructor(new Float32Array(bk.v),3));
          geo.computeVertexNormals();geo.computeBoundingSphere();geometries.push(geo);
          group.add(new sample.constructor(geo,mat(hex)));
        }
      };
      const BOX=[0,1,3,0,3,2,4,6,7,4,7,5,0,4,5,0,5,1,2,3,7,2,7,6,0,2,6,0,6,4,1,5,7,1,7,3];
      const box=(x,y,z,w,h,d,hex)=>{const p=[];for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1])p.push([x+a*w/2,y+b*h/2,z+c*d/2]);shape(p,BOX,hex);};
      const oval=(x,y,z,rx,ry,rz,hex)=>{const p=[],ix=[],n=12,m=8;
        for(let j=0;j<=m;j++)for(let i=0;i<n;i++){const v=Math.PI*j/m,a=2*Math.PI*i/n;p.push([x+rx*Math.sin(v)*Math.cos(a),y+ry*Math.cos(v),z+rz*Math.sin(v)*Math.sin(a)]);}
        for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;ix.push(a,b,c,b,d,c);}
        shape(p,ix,hex);};
      const RED=0xa32525,WHITE=0xeef0ee;
      const MS={"N":28,"red":[[12,0,16,2],[8,1,12,2],[16,1,20,2],[7,2,10,3],[18,2,21,3],[5,3,8,4],[20,3,23,4],[4,4,6,5],[9,4,16,17],[22,4,24,5],[3,5,5,6],[23,5,25,6],[3,6,4,8],[24,6,25,8],[2,7,3,10],[25,7,26,10],[1,8,2,20],[26,8,27,20],[17,9,21,12],[3,11,9,17],[0,12,1,16],[16,12,19,13],[27,12,28,16],[16,13,18,24],[18,14,25,17],[11,17,14,18],[15,17,16,25],[18,17,20,23],[2,18,3,21],[10,18,13,19],[25,18,26,21],[8,19,12,21],[3,20,4,23],[24,20,25,23],[9,21,12,22],[4,22,5,24],[23,22,24,24],[5,23,6,25],[22,23,23,25],[6,24,8,25],[16,24,17,25],[20,24,22,25],[7,25,10,26],[18,25,21,26],[8,26,20,27],[12,27,16,28]],"white":[[10,2,18,4],[8,3,10,4],[18,3,20,9],[6,4,9,11],[16,4,18,9],[20,4,22,9],[5,5,6,11],[22,5,23,14],[4,6,5,11],[23,6,24,14],[3,8,4,11],[24,8,25,14],[16,9,17,12],[21,9,22,14],[2,10,3,18],[25,10,26,18],[19,12,21,14],[18,13,19,14],[3,17,11,18],[14,17,15,26],[20,17,25,20],[3,18,10,19],[13,18,14,26],[3,19,8,20],[12,19,13,26],[4,20,8,22],[20,20,24,22],[8,21,9,25],[5,22,8,23],[9,22,12,25],[20,22,23,23],[6,23,8,24],[18,23,22,24],[17,24,20,25],[10,25,12,26],[15,25,18,26]]};
      const sym=(cx,cy,cz,size,dir)=>{
        const N=MS.N,cs=size/N;
        const put=(r,hex,t,off)=>{
          const [x0,y0,x1,y1]=r,uc=((x0+x1)/2-N/2)*cs*dir,vc=(N/2-(y0+y1)/2)*cs;
          box(cx+uc,cy+vc,cz+dir*off,(x1-x0)*cs,(y1-y0)*cs,t,hex);
        };
        for(const r of MS.white)put(r,WHITE,.012,0);
        for(const r of MS.red)put(r,RED,.012,.010);
      };
      if(kind==='leader'){
        oval(-.305,.425,0,.23,.08,.22,0x14171b);          // black underlay
        box(-.16,.49,0,.3,.03,.21,0x14171b);               // collar plate
        oval(-.30,.455,0,.22,.11,.21,0xd9741a);             // orange shoulder pad
        box(-.30,.385,0,.18,.02,.17,0x2b3138);
      } else if(kind==='gunner'){
        oval(-.305,.44,0,.17,.11,.18,0x14171b);          // black shoulder pad
        box(-.305,.385,0,.14,.022,.15,0x2b3138);
      } else {
        oval(0,.748,-.008,.052,.152,.19,RED);                 // helmet stripe
        oval(-.30,.43,0,.16,.1,.17,RED);                       // red shoulder plate
        // medical symbol on the chest and on the backpack
        sym(0,.40,.235,.14,1);sym(0,.30,-.236,.18,-1);
      }
      finish();
      upper.add(group);
      medicLooks.set(unit,{group,materials,geometries,kind});
    }
    api.registerSystem({name:'imperialMedicLook',every:.5,update(game){
      try{
        for(const unit of game.squad||[]){
          if(!unit||typeof unit!=='object')continue;
          const kind=unit.role==='medic'?'medic':unit.role==='gunner'?'gunner':unit.role==='leader'&&FACTION==='empire'?'leader':null;
          if(kind&&!unit.dead&&unit.body)applyMedic(unit,kind);
          else if(medicLooks.has(unit))clearMedic(unit);
        }
      }catch(error){api.warn('Medic look: '+(error&&error.message||error));}
    }});
  } catch(error) { api.warn('Medic look setup: '+error); }

  // Give downed pilots a dark flight suit and helmet. Keep native animation nodes.
  try {
    const pilotLooks = new WeakMap();
    function clearPilotLook(unit) {
      const state = pilotLooks.get(unit);
      if (!state) return;
      state.group.parent?.remove(state.group);
      for (const [mesh, material] of state.originals) mesh.material = material;
      for (const material of state.materials) material.dispose?.();
      for (const geometry of state.geometries) geometry.dispose?.();
      pilotLooks.delete(unit);
    }
    function applyPilotLook(unit) {
      const body = unit.body, upper = body?.upper;
      if (!upper?.constructor || !body?.g) return;
      const prior = pilotLooks.get(unit);
      if (prior?.group.parent === upper) return;
      if (prior) clearPilotLook(unit);
      let sample;
      upper.traverse(o => {
        if (!sample && o.isMesh && o.geometry?.attributes?.position && o.material?.clone) sample = o;
      });
      if (!sample) return;
      const group = new upper.constructor(), originals = [], materials = [], geometries = [];
      const palette = {};
      function material(hex) {
        if (!palette[hex]) {
          const m = sample.material.clone();
          m.color?.setHex(hex);
          m.map = null;
          m.vertexColors = false;
          m.needsUpdate = true;
          palette[hex] = m;
          materials.push(m);
        }
        return palette[hex];
      }
      function shape(points, indices, hex) {
        const geo = sample.geometry.clone();
        for (const key of Object.keys(geo.attributes)) geo.deleteAttribute(key);
        geo.setIndex(null);
        const Position = sample.geometry.attributes.position.constructor;
        const vertices = [];
        for (const i of indices) vertices.push(...points[i]);
        geo.setAttribute('position', new Position(new Float32Array(vertices), 3));
        geo.computeVertexNormals();
        geo.computeBoundingSphere();
        const mesh = new sample.constructor(geo, material(hex));
        geometries.push(geo);
        group.add(mesh);
        return mesh;
      }
      function box(x,y,z,w,h,d,hex) {
        const p = [];
        for (const a of [-1,1]) for (const b of [-1,1]) for (const c of [-1,1])
          p.push([x+a*w/2,y+b*h/2,z+c*d/2]);
        shape(p,[0,1,3,0,3,2,4,6,7,4,7,5,0,4,5,0,5,1,2,3,7,2,7,6,0,2,6,0,6,4,1,5,7,1,7,3],hex);
      }
      function oval(x,y,z,rx,ry,rz,hex) {
        const p=[], ix=[], n=12, m=8;
        for(let j=0;j<=m;j++) for(let i=0;i<n;i++) {
          const v=Math.PI*j/m, a=2*Math.PI*i/n;
          p.push([x+rx*Math.sin(v)*Math.cos(a),y+ry*Math.cos(v),z+rz*Math.sin(v)*Math.sin(a)]);
        }
        for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
          const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;
          ix.push(a,b,c,b,d,c);
        }
        shape(p,ix,hex);
      }
      const black=0x20242b, plate=0x343b45, edge=0x505966, visor=0x101920;
      oval(0,.70,0,.205,.225,.205,black);
      oval(0,.66,.11,.145,.13,.13,plate);
      box(0,.75,.185,.32,.075,.065,visor);
      box(0,.80,.175,.34,.035,.07,edge);
      box(0,.62,.215,.16,.085,.065,black);
      for (const s of [-1,1]) {
        box(s*.18,.67,-.015,.055,.19,.19,plate);
        oval(s*.14,.60,.12,.052,.06,.06,edge);
        oval(s*.28,.35,0,.12,.115,.14,plate);
      }
      box(0,.26,.18,.24,.22,.09,plate);
      box(0,.30,.232,.18,.06,.025,edge);
      box(-.055,.22,.233,.035,.035,.025,0x7694b0);
      box(0,.25,-.19,.30,.39,.17,black);
      box(0,.27,-.28,.25,.30,.06,plate);
      const skip = body.gun;
      function darken(o) {
        if (o === skip) return;
        if (o.isMesh && o.material?.clone) {
          originals.push([o,o.material]);
          o.material = material(0x292e36);
        }
        for (const child of o.children || []) darken(child);
      }
      for (const node of [upper,body.legL,body.legR]) if (node) darken(node);
      upper.add(group);
      pilotLooks.set(unit,{group,originals,materials,geometries});
    }
    api.registerSystem({
      name:'imperialCrashedPilotVisuals', every:0.5,
      update(game) {
        const down = new Set((game.campaign?.ship?.craft?.pilots || [])
          .filter(p=>p.status==='down' && p.from==='squad').map(p=>p.uid));
        for (const unit of game.units || []) {
          try {
            if (unit.crewPilot || down.has(unit.id)) applyPilotLook(unit);
            else if (pilotLooks.has(unit)) clearPilotLook(unit);
          } catch (error) { /* Leave the native model intact if its shape changes. */ }
        }
      }
    });
  } catch (error) { api.warn('Imperial pilot visuals: ' + error); }



  // Reserve the original clips for the squad leader.
  const imperialOriginalVoices = new WeakMap();
  try {
    const nativeFemaleNames = new Set(["Mara","Lena","Yuki","Asha","Dara","Faye","Hana","Mina","Oya","Rhea","Tamsin","Vera","Yara","Anouk","Darya","Freya","Ada","Dasha","Ilse","Nadia","Sasha","Tess","Zara","Kira","Lina","Maya","Nia","Sofia","Ines","Elif"]);
    function voiceHash(unit) {
      let hash=2166136261;
      for (const ch of String(unit.name || unit.id || '')) hash=Math.imul(hash ^ ch.charCodeAt(0),16777619);
      return hash >>> 0;
    }
    const leaderIdentity = new WeakMap();
    function routeLeaderVoice(game) {
      globalThis.__idGame=game;
      for (const unit of game?.squad || []) {
        if (!unit || typeof unit !== 'object') continue;
        if (!imperialOriginalVoices.has(unit)) {
          const voice=String(unit.voice || '');
          if (!/^[mfdr][1-4]$/.test(voice) && unit.role!=='leader') continue;
          const first=String(unit.name || '').trim().split(/\s+/)[0];
          const female=/^f/.test(voice) || unit.sex==='f' || unit.female===true ||
            (unit.sex!=='m' && unit.female!==false && nativeFemaleNames.has(first));
          const base0=voice.replace(/^[dr]/,'m');
          const original=female && !/^f/.test(base0) ? 'f'+(1+voiceHash(unit)%4) :
            /^[mf][1-4]$/.test(base0) ? base0 : 'm1';
          imperialOriginalVoices.set(unit,original);
        }
        const original=imperialOriginalVoices.get(unit);
        if (unit.role==='leader') {
          let saved=leaderIdentity.get(unit);
          if (!saved) {
            saved={hadSex:Object.hasOwn(unit,'sex'),sex:unit.sex,
              hadFemale:Object.hasOwn(unit,'female'),female:unit.female,ident:null};
            leaderIdentity.set(unit,saved);
          }
          unit.sex='m';
          if (saved.hadFemale) unit.female=false;
          if (unit.ident && typeof unit.ident==='object') {
            if (saved.ident!==unit.ident) {
              saved.ident=unit.ident;
              saved.identHadSex=Object.hasOwn(unit.ident,'sex');
              saved.identSex=unit.ident.sex;
            }
            unit.ident.sex='m';
          }
          unit.voice=voiceFor('m4');
        } else {
          const saved=leaderIdentity.get(unit);
          if (saved) {
            if (saved.hadSex) unit.sex=saved.sex; else delete unit.sex;
            if (saved.hadFemale) unit.female=saved.female;
            if (saved.ident) {
              if (saved.identHadSex) saved.ident.sex=saved.identSex;
              else delete saved.ident.sex;
            }
            leaderIdentity.delete(unit);
          }
          let routed=original==='m4' ? 'm'+(1+voiceHash(unit)%3) : original;
          if (FACTION==='trade' && /^f/.test(routed)) routed='m2';   // women keep the base-game voices in the Empire and Rebel campaigns
          unit.voice=voiceFor(routed);
        }
      }
    }
    api.registerSystem({name:'imperialLeaderVoice', every:0.1,
      init(game) { routeLeaderVoice(game); },
      update(game) { routeLeaderVoice(game); }
    });
    const voiceRules=[["vo_m1_contact_1","trooper-contact.wav",false],["vo_m1_contact_2","trooper-contact.wav",false],["vo_m1_contact_3","trooper-contact.wav",false],["vo_m1_reload_1","trooper-reloading.wav",false],["vo_m1_reload_2","trooper-reloading.wav",false],["vo_m1_dry_1","trooper-dry.wav",false],["vo_m1_hit_1","trooper-hit.wav",false],["vo_m1_medic_1","trooper-medic.wav",false],["vo_m1_medic_2","trooper-medic.wav",false],["vo_m1_mandown_1","trooper-trooper-down.wav",false],["vo_m1_mandown_2","trooper-trooper-down.wav",false],["vo_m1_treat_1","trooper-medic.wav",false],["vo_m1_moving_1","trooper-moving.wav",true],["vo_m1_moving_2","trooper-moving.wav",true],["vo_m1_engage_1","trooper-contact.wav",false],["vo_m1_kill_1","trooper-kill.wav",false],["vo_m1_kill_2","trooper-kill.wav",false],["vo_m1_kill_3","trooper-kill.wav",false],["vo_m1_pinned_1","trooper-seeking-cover.wav",false],["vo_m1_pinned_2","trooper-seeking-cover.wav",false],["vo_m1_extract_1","trooper-extract.wav",true],["vo_m1_incoming_1","trooper-incoming.wav",false],["vo_m1_incoming_2","trooper-incoming.wav",false],["vo_m1_affirm_1","trooper-affirm.wav",true],["vo_m2_contact_1","trooper-contact.wav",false],["vo_m2_contact_2","trooper-contact.wav",false],["vo_m2_contact_3","trooper-contact.wav",false],["vo_m2_reload_1","trooper-reloading.wav",false],["vo_m2_reload_2","trooper-reloading.wav",false],["vo_m2_dry_1","trooper-dry.wav",false],["vo_m2_hit_1","trooper-hit.wav",false],["vo_m2_medic_1","trooper-medic.wav",false],["vo_m2_medic_2","trooper-medic.wav",false],["vo_m2_mandown_1","trooper-trooper-down.wav",false],["vo_m2_mandown_2","trooper-trooper-down.wav",false],["vo_m2_treat_1","trooper-medic.wav",false],["vo_m2_moving_1","trooper-moving.wav",true],["vo_m2_moving_2","trooper-moving.wav",true],["vo_m2_engage_1","trooper-contact.wav",false],["vo_m2_kill_1","trooper-kill.wav",false],["vo_m2_kill_2","trooper-kill.wav",false],["vo_m2_kill_3","trooper-kill.wav",false],["vo_m2_pinned_1","trooper-seeking-cover.wav",false],["vo_m2_pinned_2","trooper-seeking-cover.wav",false],["vo_m2_extract_1","trooper-extract.wav",true],["vo_m2_incoming_1","trooper-incoming.wav",false],["vo_m2_incoming_2","trooper-incoming.wav",false],["vo_m2_affirm_1","trooper-affirm.wav",true],["vo_m1_suppressing_1","trooper-suppressing.wav",false],["vo_m1_suppressing_2","trooper-suppressing.wav",false],["vo_m2_suppressing_1","trooper-suppressing.wav",false],["vo_m2_suppressing_2","trooper-suppressing.wav",false],["vo_m1_hit_2","trooper-hit.wav",false],["vo_m1_hit_3","trooper-hit.wav",false],["vo_m1_reload_3","trooper-reloading.wav",false],["vo_m1_incoming_3","trooper-incoming.wav",false],["vo_m1_contact_4","trooper-contact.wav",false],["vo_m1_moving_3","trooper-moving.wav",true],["vo_m1_kill_4","trooper-kill.wav",false],["vo_m1_suppressing_3","trooper-suppressing.wav",false],["vo_m1_medic_3","trooper-medic.wav",false],["vo_m1_takingfire_1","trooper-incoming.wav",false],["vo_m1_takingfire_2","trooper-incoming.wav",false],["vo_m1_cover_1","trooper-seeking-cover.wav",false],["vo_m1_cover_2","trooper-seeking-cover.wav",false],["vo_m2_hit_2","trooper-hit.wav",false],["vo_m2_hit_3","trooper-hit.wav",false],["vo_m2_reload_3","trooper-reloading.wav",false],["vo_m2_incoming_3","trooper-incoming.wav",false],["vo_m2_contact_4","trooper-contact.wav",false],["vo_m2_moving_3","trooper-moving.wav",true],["vo_m2_kill_4","trooper-kill.wav",false],["vo_m2_suppressing_3","trooper-suppressing.wav",false],["vo_m2_medic_3","trooper-medic.wav",false],["vo_m2_takingfire_1","trooper-incoming.wav",false],["vo_m2_takingfire_2","trooper-incoming.wav",false],["vo_m2_cover_1","trooper-seeking-cover.wav",false],["vo_m2_cover_2","trooper-seeking-cover.wav",false],["vo_m1_pain_1","trooper-pain.wav",false],["vo_m1_pain_2","trooper-pain.wav",false],["vo_m1_contact_5","trooper-contact.wav",false],["vo_m1_contact_6","trooper-contact.wav",false],["vo_m1_reload_4","trooper-reloading.wav",false],["vo_m1_reload_5","trooper-reloading.wav",false],["vo_m1_hit_4","trooper-hit.wav",false],["vo_m1_hit_5","trooper-hit.wav",false],["vo_m1_kill_5","trooper-kill.wav",false],["vo_m1_kill_6","trooper-kill.wav",false],["vo_m1_suppressing_4","trooper-suppressing.wav",false],["vo_m1_suppressing_5","trooper-suppressing.wav",false],["vo_m2_pain_1","trooper-pain.wav",false],["vo_m2_pain_2","trooper-pain.wav",false],["vo_m2_contact_5","trooper-contact.wav",false],["vo_m2_contact_6","trooper-contact.wav",false],["vo_m2_reload_4","trooper-reloading.wav",false],["vo_m2_reload_5","trooper-reloading.wav",false],["vo_m2_hit_4","trooper-hit.wav",false],["vo_m2_hit_5","trooper-hit.wav",false],["vo_m2_kill_5","trooper-kill.wav",false],["vo_m2_kill_6","trooper-kill.wav",false],["vo_m2_suppressing_4","trooper-suppressing.wav",false],["vo_m2_suppressing_5","trooper-suppressing.wav",false],["vo_m3_incoming_1","trooper-incoming.wav",false],["vo_m3_incoming_2","trooper-incoming.wav",false],["vo_m3_incoming_3","trooper-incoming.wav",false],["vo_m3_mandown_1","trooper-trooper-down.wav",false],["vo_m3_mandown_2","trooper-trooper-down.wav",false],["vo_m3_medic_1","trooper-medic.wav",false],["vo_m3_medic_2","trooper-medic.wav",false],["vo_m3_medic_3","trooper-medic.wav",false],["vo_m3_contact_1","trooper-contact.wav",false],["vo_m3_contact_2","trooper-contact.wav",false],["vo_m3_contact_3","trooper-contact.wav",false],["vo_m3_contact_4","trooper-contact.wav",false],["vo_m3_contact_5","trooper-contact.wav",false],["vo_m3_contact_6","trooper-contact.wav",false],["vo_m3_pain_1","trooper-pain.wav",false],["vo_m3_pain_2","trooper-pain.wav",false],["vo_m3_kill_1","trooper-kill.wav",false],["vo_m3_kill_2","trooper-kill.wav",false],["vo_m3_kill_3","trooper-kill.wav",false],["vo_m3_kill_4","trooper-kill.wav",false],["vo_m3_kill_5","trooper-kill.wav",false],["vo_m3_kill_6","trooper-kill.wav",false],["vo_m3_extract_1","trooper-extract.wav",true],["vo_m3_pinned_1","trooper-seeking-cover.wav",false],["vo_m3_pinned_2","trooper-seeking-cover.wav",false],["vo_m3_suppressing_1","trooper-suppressing.wav",false],["vo_m3_suppressing_2","trooper-suppressing.wav",false],["vo_m3_suppressing_3","trooper-suppressing.wav",false],["vo_m3_suppressing_4","trooper-suppressing.wav",false],["vo_m3_suppressing_5","trooper-suppressing.wav",false],["vo_m3_takingfire_1","trooper-incoming.wav",false],["vo_m3_takingfire_2","trooper-incoming.wav",false],["vo_m3_cover_1","trooper-seeking-cover.wav",false],["vo_m3_cover_2","trooper-seeking-cover.wav",false],["vo_m3_dry_1","trooper-dry.wav",false],["vo_m3_hit_1","trooper-hit.wav",false],["vo_m3_hit_2","trooper-hit.wav",false],["vo_m3_hit_3","trooper-hit.wav",false],["vo_m3_hit_4","trooper-hit.wav",false],["vo_m3_hit_5","trooper-hit.wav",false],["vo_m3_treat_1","trooper-medic.wav",false],["vo_m3_reload_1","trooper-reloading.wav",false],["vo_m3_reload_2","trooper-reloading.wav",false],["vo_m3_reload_3","trooper-reloading.wav",false],["vo_m3_reload_4","trooper-reloading.wav",false],["vo_m3_reload_5","trooper-reloading.wav",false],["vo_m3_engage_1","trooper-contact.wav",false],["vo_m3_moving_1","trooper-moving.wav",true],["vo_m3_moving_2","trooper-moving.wav",true],["vo_m3_moving_3","trooper-moving.wav",true],["vo_m3_affirm_1","trooper-affirm.wav",true]];
    voiceRules.push(...JSON.parse('[["vo_m1_grenade_1","trooper-incoming-urgent.wav",false],["vo_m1_grenade_2","trooper-incoming-urgent.wav",false],["vo_m1_capture_1","trooper-affirm.wav",false],["vo_m1_lased_1","trooper-incoming-urgent.wav",false],["vo_m1_lased_2","trooper-incoming-urgent.wav",false],["vo_m1_secure_1","trooper-affirm.wav",true],["vo_m1_secure_2","trooper-affirm.wav",true],["vo_m1_lost_1","trooper-trooper-down.wav",false],["vo_m2_grenade_1","trooper-incoming-urgent.wav",false],["vo_m2_grenade_2","trooper-incoming-urgent.wav",false],["vo_m2_capture_1","trooper-affirm.wav",false],["vo_m2_lased_1","trooper-incoming-urgent.wav",false],["vo_m2_lased_2","trooper-incoming-urgent.wav",false],["vo_m2_secure_1","trooper-affirm.wav",true],["vo_m2_secure_2","trooper-affirm.wav",true],["vo_m2_lost_1","trooper-trooper-down.wav",false],["vo_m1_charging_1","trooper-contact.wav",false],["vo_m1_charging_2","trooper-contact.wav",false],["vo_m2_charging_1","trooper-contact.wav",false],["vo_m2_charging_2","trooper-contact.wav",false],["vo_m1_flare_1","trooper-incoming.wav",false],["vo_m1_lightsout_1","trooper-seeking-cover.wav",false],["vo_m1_garrison_1","trooper-affirm.wav",true],["vo_m1_ungarrison_1","trooper-moving.wav",true],["vo_m1_boarders_1","trooper-contact.wav",false],["vo_m2_flare_1","trooper-incoming.wav",false],["vo_m2_lightsout_1","trooper-seeking-cover.wav",false],["vo_m2_garrison_1","trooper-affirm.wav",true],["vo_m2_ungarrison_1","trooper-moving.wav",true],["vo_m2_boarders_1","trooper-contact.wav",false],["vo_m1_shotout_1","trooper-contact.wav",false],["vo_m1_splash_1","trooper-kill.wav",false],["vo_m2_shotout_1","trooper-contact.wav",false],["vo_m2_splash_1","trooper-kill.wav",false],["vo_m1_throwback_1","trooper-incoming-urgent.wav",false],["vo_m1_throwback_2","trooper-incoming-urgent.wav",false],["vo_m1_nadeout_1","trooper-incoming-urgent.wav",false],["vo_m1_nadeout_2","trooper-incoming-urgent.wav",false],["vo_m1_wounded_1","trooper-pain.wav",false],["vo_m1_wounded_2","trooper-pain.wav",false],["vo_m1_medcoming_1","trooper-medic-coming.wav",false],["vo_m1_medcoming_2","trooper-medic-coming.wav",false],["vo_m1_blindfire_1","trooper-suppressing.wav",false],["vo_m1_blindfire_2","trooper-suppressing.wav",false],["vo_m1_melee_1","trooper-contact.wav",false],["vo_m1_melee_2","trooper-contact.wav",false],["vo_m1_lastmag_1","trooper-reloading.wav",false],["vo_m1_lastmag_2","trooper-reloading.wav",false],["vo_m2_throwback_1","trooper-incoming-urgent.wav",false],["vo_m2_throwback_2","trooper-incoming-urgent.wav",false],["vo_m2_nadeout_1","trooper-incoming-urgent.wav",false],["vo_m2_nadeout_2","trooper-incoming-urgent.wav",false],["vo_m2_wounded_1","trooper-pain.wav",false],["vo_m2_wounded_2","trooper-pain.wav",false],["vo_m2_medcoming_1","trooper-medic-coming.wav",false],["vo_m2_medcoming_2","trooper-medic-coming.wav",false],["vo_m2_blindfire_1","trooper-suppressing.wav",false],["vo_m2_blindfire_2","trooper-suppressing.wav",false],["vo_m2_melee_1","trooper-contact.wav",false],["vo_m2_melee_2","trooper-contact.wav",false],["vo_m2_lastmag_1","trooper-reloading.wav",false],["vo_m2_lastmag_2","trooper-reloading.wav",false],["vo_m3_lost_1","trooper-trooper-down.wav",false],["vo_m3_grenade_1","trooper-incoming-urgent.wav",false],["vo_m3_grenade_2","trooper-incoming-urgent.wav",false],["vo_m3_nadeout_1","trooper-incoming-urgent.wav",false],["vo_m3_nadeout_2","trooper-incoming-urgent.wav",false],["vo_m3_throwback_1","trooper-incoming-urgent.wav",false],["vo_m3_throwback_2","trooper-incoming-urgent.wav",false],["vo_m3_wounded_1","trooper-pain.wav",false],["vo_m3_wounded_2","trooper-pain.wav",false],["vo_m3_medcoming_1","trooper-medic-coming.wav",false],["vo_m3_medcoming_2","trooper-medic-coming.wav",false],["vo_m3_melee_1","trooper-contact.wav",false],["vo_m3_melee_2","trooper-contact.wav",false],["vo_m3_blindfire_1","trooper-suppressing.wav",false],["vo_m3_blindfire_2","trooper-suppressing.wav",false],["vo_m3_lastmag_1","trooper-reloading.wav",false],["vo_m3_lastmag_2","trooper-reloading.wav",false],["vo_m3_charging_1","trooper-contact.wav",false],["vo_m3_charging_2","trooper-contact.wav",false],["vo_m3_flare_1","trooper-incoming.wav",false],["vo_m3_lightsout_1","trooper-seeking-cover.wav",false],["vo_m3_garrison_1","trooper-affirm.wav",true],["vo_m3_ungarrison_1","trooper-moving.wav",true],["vo_m3_shotout_1","trooper-contact.wav",false],["vo_m3_splash_1","trooper-kill.wav",false],["vo_m3_boarders_1","trooper-contact.wav",false],["vo_m3_lased_1","trooper-incoming-urgent.wav",false],["vo_m3_lased_2","trooper-incoming-urgent.wav",false],["vo_m3_secure_1","trooper-affirm.wav",true],["vo_m3_secure_2","trooper-affirm.wav",true]]'));
    let previousBank=null, previousCombat=null, previousFaction='';
    const leaderOriginal=new Map();
    function syncTrooperVoiceContext() {
      const audio=globalThis.__sys?.audio;
      const bank=audio?.audio?.bank;
      const state=audio?.music?.state?.();
      if (!bank || !state) return;
      const combat=!!state.combat || ['combat','space_battle','ward_strike','hostile_city','tension'].includes(state.state);
      if (bank===previousBank && combat===previousCombat && FACTION===previousFaction) return;
      const fxk=(key,c)=>{
        if (FACTION==='trade') return c.replace(/^trooper-/,'droid-');
        if (FACTION==='rebel') return c.replace(/^trooper-(.+)\.wav$/,(_m,n)=>'rebel-m-'+n+'.wav');
        return c;
      };
      const anyVariant=(key,clip,file)=>file===clip || file===fxk(key,clip) ||
        file===clip.replace(/^trooper-/,'droid-') || (/^trooper-(.+)\.wav$/.test(clip) && file===clip.replace(/^trooper-(.+)\.wav$/,(_m,n)=>'rebel-m-'+n+'.wav'));
      if (!voiceRules.some(([key,clip])=>anyVariant(key,clip,bank[key]?.file) || bank[key]?.file==='trooper-silent.wav')) return;
      for (const [key,clip,isPeaceful] of voiceRules) {
        const entry=bank[key];
        if (entry && (anyVariant(key,clip,entry.file) || entry.file==='trooper-silent.wav'))
          entry.file=(isPeaceful ? !combat : combat) ? fxk(key,clip) : 'trooper-silent.wav';
      }
      // The droid (d1-d3) and Rebel (r1-r3) banks follow the same combat/quiet rule as the Imperial one.
      for (const [key,clip,isPeaceful] of voiceRules) {
        if (!/^vo_m[1-3]_/.test(key)) continue;
        for (const pre of ['d','r']) {
          const entry=bank[key.replace(/^vo_m/,'vo_'+pre)];
          if (!entry) continue;
          const real=pre==='d' ? clip.replace(/^trooper-/,'droid-') : clip.replace(/^trooper-(.+)\.wav$/,'rebel-m-$1.wav');
          entry.file=(isPeaceful ? !combat : combat) ? real : 'trooper-silent.wav';
        }
      }
      // The Drop Leader (m4) is not gated: it speaks as a super battle droid for the Trade Federation.
      for (const key of Object.keys(bank)) {
        if (!/^vo_m4_/.test(key)) continue;
        const e=bank[key]; if (!e || typeof e.file!=='string') continue;
        if (!leaderOriginal.has(key)) { if (/^(sbd|rebel-m)-/.test(e.file)) continue; leaderOriginal.set(key,e.file); }
        const orig=leaderOriginal.get(key);
        const nm=/^leader-vox-(.+)\.wav$/.exec(orig)?.[1]||'affirm';
        const want=FACTION==='trade' ? 'sbd-'+nm+'.wav' : FACTION==='rebel' ? 'rebel-m-'+nm+'.wav' : orig;
        if (e.file!==want) e.file=want;
      }
      previousBank=bank; previousCombat=combat; previousFaction=FACTION;
    }
    // TEMPORARY diagnostic: shows a text box with voice state, once per faction, about 8 seconds after the mod loads in a Trade/Rebel campaign.
    let voiceDiagFor='', diagTicks=0;
    setInterval(()=>{ let dmsg='';
      try{
        diagTicks++;
        if(voiceDiagFor===FACTION) return;
        const g=globalThis.__idGame; const sq=g?.squad; const bk=globalThis.__sys?.audio?.audio?.bank;
        if(diagTicks<3) return;
        voiceDiagFor=FACTION;
        const u=(sq||[]).find(x=>x&&x.role!=='leader')||(sq||[])[0]||{};
        const vk=Object.keys(u).filter(k=>/voice|ident|sex|female|vo/i.test(k));
        dmsg='VOICE DIAG '+FACTION+' | game='+!!g+' squad='+(sq&&sq.length)+' bank='+!!bk+' | unit.voice='+u.voice+' keys='+vk.join(',')+' ident='+JSON.stringify(u.ident&&Object.fromEntries(Object.entries(u.ident).filter(([k,v])=>typeof v!=='object')))+' | m1_contact_1='+JSON.stringify(bk&&bk.vo_m1_contact_1)+' | d1_contact_1='+JSON.stringify(bk&&bk.vo_d1_contact_1)+' | r1_contact_1='+JSON.stringify(bk&&bk.vo_r1_contact_1)+' | bankKeys='+(bk&&Object.keys(bk).length)+' | allVoices='+JSON.stringify((sq||[]).map(x=>x&&x.voice))+' | audioKeys='+Object.keys(globalThis.__sys?.audio||{}).join(',');
        try{ const sy=globalThis.__sys||{}; const all=Object.keys(sy); dmsg+=' | SYS_ALL='+all.join(',')+' | BLOODISH='+all.filter(k=>/blood|gore|fx|part|hit|decal|stain|splat|wound|death|corpse|gib/i.test(k)).map(k=>k+'{'+(sy[k]&&typeof sy[k]==='object'?Object.keys(sy[k]).join('/'):typeof sy[k])+'}').join(' ')+' | BLOODSRC='+(()=>{try{for(const k of all){if(/blood|gore|decal|stain|splat/i.test(k)){const o=sy[k];const f=o&&(o.update||o.perFrame||o.init);if(f)return k+': '+String(f).replace(/\s+/g,' ').slice(0,700);}}}catch(_){}return 'none';})(); }catch(e6){ dmsg+=' | sys diag err '+e6; }
                try{ const t=api.getTable('CRAFT'); dmsg+=' | CRAFT.kestrel='+JSON.stringify(t&&t.kestrel)+' | CRAFT.fighter='+JSON.stringify(t&&t.fighter)+' | applied='+appliedFaction+' patchReport='+JSON.stringify(patchReport); }catch(e4){ dmsg+=' | craft diag err '+e4; }
        try{ dmsg+=' | apiKeys='+Object.keys(api).join(',')+' | SET_SRC='+String(globalThis.__sys.audio.set).replace(/\s+/g,' ').slice(0,600)+' | MUTE_SRC='+String(globalThis.__sys.audio.mute).replace(/\s+/g,' ').slice(0,300); }catch(e5){ dmsg+=' | api diag err '+e5; }
        try{ const k=globalThis.__sys.audio.sounds(); dmsg+=' | PATCHTABLE_SRC='+String(api.patchTable).replace(/\s+/g,' ').slice(0,500)+' | voiceFiles='+voiceFilesFor+' set='+voiceSetCount+' err='+voiceSetErrors+' | soundsCount='+k.length+' hasD1='+k.includes('vo_d1_contact_1')+' hasD4='+k.includes('vo_d4_contact_1')+' hasR1='+k.includes('vo_r1_contact_1')+' hasM1='+k.includes('vo_m1_contact_1'); }catch(e3){ dmsg+=' | sounds() err '+e3; }
      }catch(e){ dmsg='VOICE DIAG error '+e; voiceDiagFor=FACTION; }
      if(!dmsg) return;
      try{ api.warn(dmsg); }catch(_){}
      try{
        const box=document.createElement('div');
        box.style.cssText='position:fixed;left:8px;bottom:8px;max-width:900px;max-height:80vh;overflow:auto;z-index:2147483647;background:#000d;color:#fff;font:12px monospace;padding:8px;white-space:pre-wrap;user-select:text;pointer-events:auto';
        box.textContent=dmsg.replace(/ \| /g,'\n')+'\n(click to close)'; box.onclick=()=>box.remove(); (document.body||document.documentElement).appendChild(box);
      }catch(_){}
    },3000);
    setInterval(syncTrooperVoiceContext,100);
    syncTrooperVoiceContext();
  } catch(error) { api.warn('Leader voice routing: '+error); }

  // Ship-view cosmetics. Native construction objects are restored on exit.
  try {
    const states = new WeakMap();
    let lastView = null;
    let lastError = '';
    function buildShell(view,faction) {
      const ship = view.ship;
      const globe = view.globe;
      const Geometry = Object.getPrototypeOf(Object.getPrototypeOf(globe.geometry)).constructor;
      const Attribute = globe.geometry.attributes.position.constructor;
      const Mesh = globe.constructor;
      const group = new ship.constructor();
      group.name = 'imperial-dominion-exterior';
      const resources = [];
      const PAL = {
        empire:{hull:0xaeb8c1,edge:0x56636f,panel:0x8996a2,light:0xcbd3da,glass:0x52778c},
        trade:{hull:0xb89a6a,edge:0x6e5a3c,panel:0x9a8156,light:0xd9c291,glass:0x4a6f78},
        rebel:{hull:0x3d424b,edge:0x23272d,panel:0x555b66,light:0x8fb4d6,glass:0x3b6f93,red:0x9b3b34}
      };
      const colors = PAL[faction||'empire'];
      const materials = {};
      for (const [key,color] of Object.entries(colors)) {
        const material = new view.M.metal.constructor({color,side:2});
        if ('shininess' in material) material.shininess=18;
        materials[key] = material;
        resources.push(material);
      }
      const faces = {};
      function face(key,points) {
        const list = faces[key] || (faces[key] = []);
        for (let i=1;i<points.length-1;i++) list.push(...points[0],...points[i],...points[i+1]);
      }
      if (faction==='trade') {
        // Core ship: one huge ring-and-hub hull that covers the whole native Bulwark footprint
        // (x -129..51, z -128..128 measured in game), with a flat deck so the build grid sits inside it.
        const cx=-39,N=72,RD=168,R0=190,RIM=14,DECK=6.9;
        const P=(r,t,y)=>[cx+r*Math.cos(t),y,r*Math.sin(t)];
        for (let i=0;i<N;i++) {
          const t0=i/N*Math.PI*2,t1=(i+1)/N*Math.PI*2;
          face('panel',[[cx,DECK,0],P(RD,t0,DECK),P(RD,t1,DECK)]);                         // flat deck over everything
          face('hull',[P(RD,t0,RIM),P(R0,t0,RIM),P(R0,t1,RIM),P(RD,t1,RIM)]);               // raised outer ring top
          face('edge',[P(RD,t0,DECK),P(RD,t0,RIM),P(RD,t1,RIM),P(RD,t1,DECK)]);             // inner wall of the ring
          face('edge',[P(R0,t0,RIM),P(R0,t0,-24),P(R0,t1,-24),P(R0,t1,RIM)]);               // outer wall
          face('edge',[P(R0,t0,-24),[cx,-30,0],P(R0,t1,-24)]);                               // underside
          if (i%2===0) face('light',[P(R0-7,t0,RIM+.1),P(R0-2,t0,RIM+.1),P(R0-2,t1,RIM+.1),P(R0-7,t1,RIM+.1)]);
          if (i%6===2) face('glass',[P(RD+6,t0,RIM+.1),P(RD+14,t0,RIM+.1),P(RD+14,t1,RIM+.1),P(RD+6,t1,RIM+.1)]);
        }
        // flat hub rings and spokes marked on the deck (nothing stands up from it)
        for (const [ra,rb,key] of [[40,45,'light'],[92,95,'light'],[150,153,'light']]) {
          for (let i=0;i<N;i++) {
            const t0=i/N*Math.PI*2,t1=(i+1)/N*Math.PI*2;
            face(key,[P(ra,t0,DECK+.1),P(rb,t0,DECK+.1),P(rb,t1,DECK+.1),P(ra,t1,DECK+.1)]);
          }
        }
        for (let n=0;n<4;n++) {
          const t=n*Math.PI/2+.4;
          face('light',[P(45,t-.025,DECK+.12),P(RD,t-.025,DECK+.12),P(RD,t+.025,DECK+.12),P(45,t+.025,DECK+.12)]);
        }
        // round central dome (sits inside the 40-unit hub ring)
        {
          const DN=48,DJ=8,DR=36,DH=26;
          const D=(j,t)=>{const ph=j/DJ*Math.PI/2;return P(DR*Math.cos(ph),t,DECK+DH*Math.sin(ph));};
          for (let j=0;j<DJ;j++) for (let i=0;i<DN;i++) {
            const t0=i/DN*Math.PI*2,t1=(i+1)/DN*Math.PI*2;
            const key=j===DJ-1?'light':(j%3===1?'glass':'hull');
            if (j===DJ-1) face(key,[D(j,t0),D(j,t1),D(j+1,t1)]);
            else face(key,[D(j,t0),D(j,t1),D(j+1,t1),D(j+1,t0)]);
          }
        }
        for (let n=0;n<12;n++) {   // dark landing bays on the deck rim
          const t=n/12*Math.PI*2+.13;
          face('edge',[P(155,t,DECK+.14),P(163,t,DECK+.14),P(163,t+.07,DECK+.14),P(155,t+.07,DECK+.14)]);
        }
      } else if (faction==='rebel') {
        // Long, slab-sided cruiser: tapered nose, boxy mid hull, red dorsal band, rear pylon with dish.
        const st=[[-85,40],[-40,62],[20,70],[85,66],[125,44],[148,22]];
        const wd=x=>{for(let i=0;i<st.length-1;i++){const [a,wa]=st[i],[b,wb]=st[i+1];if(x>=a&&x<=b)return wa+(wb-wa)*(x-a)/(b-a);}return 0;};
        for (let i=0;i<st.length-1;i++) {
          const [a,wa]=st[i],[b,wb]=st[i+1];
          const top=[[a,7,-wa],[b,7,-wb],[b,7,wb],[a,7,wa]];
          const low=[[a,-26,-wa*.8],[b,-26,-wb*.8],[b,-26,wb*.8],[a,-26,wa*.8]];
          face('hull',top);face('edge',low);
          for(let j=0;j<4;j++){const k=(j+1)%4;face('panel',[top[j],low[j],low[k],top[k]]);}
        }
        for (let x=-80;x<140;x+=11) {
          const w=wd(x)*.97;
          face('edge',[[x,7.1,-w],[x+.6,7.1,-w],[x+.6,7.1,w],[x,7.1,w]]);
        }
        face('red',[[-60,7.35,-6],[120,7.35,-6],[120,7.35,6],[-60,7.35,6]]);
        for (let x=-70;x<120;x+=24) for (const z of [-34,34]) face('light',[[x,7.15,z-3],[x+8,7.15,z-3],[x+8,7.15,z+3],[x,7.15,z+3]]);
        function blk(a,b,c,d,y,z,key){const top=[[a,z,c],[b,z,c],[b,z,d],[a,z,d]],low=[[a,y,c],[b,y,c],[b,y,d],[a,y,d]];face(key,top);for(let i=0;i<4;i++){const j=(i+1)%4;face('panel',[top[i],low[i],low[j],top[j]]);}}
        blk(-30,40,-18,18,7,17,'hull');
        blk(-10,22,-9,9,17,26,'edge');
        blk(95,132,-26,26,7,14,'edge');
        blk(105,125,-3,3,14,44,'hull');
        blk(98,132,-12,12,44,50,'panel');
        blk(110,120,-26,-18,-18,-8,'light');blk(110,120,18,26,-18,-8,'light');
      } else {
        const stations = [[-85,91],[-35,72],[0,57],[70,29],[112,12],[148,.5]];
        function width(x) {
          for (let i=0;i<stations.length-1;i++) {
            const [a,wa]=stations[i], [b,wb]=stations[i+1];
            if (x>=a && x<=b) return wa+(wb-wa)*(x-a)/(b-a);
          }
          return 0;
        }
        for (let i=0;i<stations.length-1;i++) {
          const [a,wa]=stations[i], [b,wb]=stations[i+1];
          const top=[[a,7,-wa],[b,7,-wb],[b,7,wb],[a,7,wa]];
          const low=[[a,-26,-wa*.94],[b,-26,-wb*.94],[b,-26,wb*.94],[a,-26,wa*.94]];
          face('hull',top);
          face('edge',low);
          for (let j=0;j<4;j++) {
            const k=(j+1)%4;
            face('edge',[top[j],low[j],low[k],top[k]]);
          }
        }
        for (let x=-79;x<140;x+=9) {
          const w=width(x)*.96;
          face('panel',[[x,7.08,-w],[x+.55,7.08,-w],[x+.55,7.08,w],[x,7.08,w]]);
          for (let lane=-4;lane<=4;lane++) {
            const z=lane*13;
            if (Math.abs(z)+4>width(x+6)*.9) continue;
            if (Math.abs(x*7+lane*13)%5===0)
              face('light',[[x+1,7.12,z-3],[x+6,7.12,z-3],[x+6,7.12,z+3],[x+1,7.12,z+3]]);
          }
        }
        function block(a,b,c,d,y,z,key) {
          const top=[[a,z,c],[b,z,c],[b,z,d],[a,z,d]];
          const low=[[a,y,c],[b,y,c],[b,y,d],[a,y,d]];
          face(key,top);
          for(let i=0;i<4;i++){const j=(i+1)%4;face('panel',[top[i],low[i],low[j],top[j]]);}
        }
        for(let i=0;i<4;i++) {
          const w=27-i*5;
          block(-58+i*6,5-i*7,-w,w,7+i*5,12+i*5,'light');
        }
        block(-37,-20,-8,8,27,37,'hull');
        block(-40,-17,-15,15,37,41,'light');
        block(-39,-18,-14,14,41,44,'glass');
        block(-41,-16,-16,16,44,46,'light');
      }
      for (const [key,positions] of Object.entries(faces)) {
        const geometry=new Geometry();
        geometry.setAttribute('position',new Attribute(new Float32Array(positions),3));
        geometry.computeVertexNormals();
        geometry.computeBoundingSphere();
        const mesh=new Mesh(geometry,materials[key]);
        mesh.raycast=()=>{};
        group.add(mesh);
        resources.push(geometry);
      }
      ship.add(group);
      return {group,resources,hidden:new Map(),overlays:new Map(),orders:new Map()};
    }
    function restore(state) {
      if (!state) return;
      state.group.visible=false;
      for (const [material,saved] of state.overlays) {
        material.depthTest=saved.depthTest;
        material.depthWrite=saved.depthWrite;
      }
      state.overlays.clear();
      for (const [object,order] of state.orders) object.renderOrder=order;
      state.orders.clear();
      for (const [object,visible] of state.hidden) object.visible=visible;
      state.hidden.clear();
    }
    function state0(v){return states.get(v);}
    function syncShipExterior() {
      const director=globalThis.__director;
      const view=director?.peek?.('ship');
      if (lastView && lastView!==view) restore(states.get(lastView));
      lastView=view || null;
      if (!view?.ship || !view.globe || !view.M?.metal) return;
      const campaign=view.campaign;
      const id=String(campaign?.shipClass||'').toLowerCase();
      const name=String(campaign?.ship?.name||'').toLowerCase();
      const faction=id==='imperial.dominion:imperialclass' || name==='imperial star destroyer' ? 'empire'
        : id==='imperial.dominion:tradeclass' || name==='trade federation core ship' ? 'trade'
        : id==='imperial.dominion:rebelclass' || name==='rebel interregnum cruiser' ? 'rebel' : '';
      // The ship screen knows the campaign before any mission starts, so let it set the faction (portraits, names, recruitment).
      if (campaign) { const f=faction||'empire'; if (f!==FACTION||appliedFaction!==f) { FACTION=f; try{applyFactionTables();}catch(_){} } }
      const show=!!faction && director.active===view && view.level==null;
      if (state0(view) && state0(view).faction!==faction) { restore(state0(view)); states.delete(view); }
      let state=states.get(view);
      if (!show) { restore(state); return; }
      if (!state) {
        try { state=buildShell(view,faction); state.faction=faction; states.set(view,state); lastError=''; }
        catch(error) {
          const message=String(error);
          if(message!==lastError) api.warn('Imperial exterior could not be drawn: '+message);
          lastError=message;
          return;
        }
      }
      state.group.visible=true;
      // Keep native build highlights and placement previews visible over the shell.
      if (view.tab==='build') {
        for (const object of [view.selLine,view.hovLine]) {
          if (!object || state.orders.has(object)) continue;
          state.orders.set(object,object.renderOrder);
          object.renderOrder=100;
        }
        for (const material of [view.selLine?.material,view.hovLine?.material,view.preview?.mat]) {
          if (!material || state.overlays.has(material)) continue;
          state.overlays.set(material,{depthTest:material.depthTest,depthWrite:material.depthWrite});
          material.depthTest=false;
          material.depthWrite=false;
        }
      } else if (state.overlays.size) {
        for (const [material,saved] of state.overlays) {
          material.depthTest=saved.depthTest;
          material.depthWrite=saved.depthWrite;
        }
        state.overlays.clear();
        for (const [object,order] of state.orders) object.renderOrder=order;
        state.orders.clear();
      }
      // Keep native rooms and their construction state untouched.
      for (const object of view.coreObjs || []) {
        if (!state.hidden.has(object)) state.hidden.set(object,object.visible);
        object.visible=false;
      }
      // Trade Federation: the core ship is the whole picture. Hide the native solar arms, side modules and placed pieces; building still works underneath.
      if (faction==='trade') hideNative(view,state);
    }
    // Hide everything on the native ship except lights, the planet, the camera, build highlights and our own shell.
    function hideNative(view,state) {
      const build=view.tab==='build';
      // The build highlights and placement preview only matter on the Build tab; elsewhere they can show as stray poles.
      const marks=[view.selLine,view.hovLine,view.preview].filter(Boolean);
      const markSet=new Set(marks);
      if (view.preview && typeof view.preview==='object') for (const v of Object.values(view.preview)) if (v && v.isObject3D) markSet.add(v);
      const keep=new Set([state.group,view.globe,view.camera]);
      if (build) for (const m of markSet) keep.add(m);
      else for (const m of markSet) { if (m.isObject3D && !state.hidden.has(m)) state.hidden.set(m,m.visible); if (m.isObject3D) m.visible=false; }
      if (build) for (const m of markSet) { if (state.hidden.has(m)) { m.visible=state.hidden.get(m); state.hidden.delete(m); } }
      const holds=o=>{let hit=false;o.traverse(c=>{if(keep.has(c))hit=true;});return hit;};
      const walk=o=>{
        for (const c of [...(o.children||[])]) {
          if (keep.has(c) || c.isLight || c.isCamera || (!build && markSet.has(c))) continue;
          if (holds(c)) { walk(c); continue; }
          if (!state.hidden.has(c)) state.hidden.set(c,c.visible);
          c.visible=false;
        }
      };
      walk(view.ship);
      // Anywhere else in the scene: hide tall, thin dark masts that are not part of the planet or our hull.
      let root=view.ship;while(root.parent)root=root.parent;
      const seen=state.seen||(state.seen=new WeakSet());
      root.traverse(o=>{
        if (!o.isMesh || seen.has(o) || !o.geometry) return;
        seen.add(o);
        for (let a=o;a;a=a.parent) if (a===state.group || a===view.globe) return;
        try {
          const g=o.geometry; if (!g.boundingBox) g.computeBoundingBox();
          const b=g.boundingBox; if (!b) return;
          o.updateWorldMatrix(true,false);
          const e=o.matrixWorld.elements;
          const sx=Math.hypot(e[0],e[1],e[2]),sy=Math.hypot(e[4],e[5],e[6]),sz=Math.hypot(e[8],e[9],e[10]);
          const w=(b.max.x-b.min.x)*sx,h=(b.max.y-b.min.y)*sy,d=(b.max.z-b.min.z)*sz;
          if (h>8 && h>2.5*Math.max(w,d)) { if (!state.hidden.has(o)) state.hidden.set(o,o.visible); o.visible=false; }
        } catch(_) {}
      });
    }
    // The game may turn parts back on between checks, so keep hidden ones hidden every frame.
    function keepHidden() {
      try {
        const view=globalThis.__director?.peek?.('ship');
        const state=view&&states.get(view);
        if (state && state.faction==='trade' && state.group.visible) for (const object of state.hidden.keys()) object.visible=false;
      } catch(_) {}
      requestAnimationFrame(keepHidden);
    }
    requestAnimationFrame(keepHidden);
    setInterval(syncShipExterior,250);
    syncShipExterior();
  } catch(error) { api.warn('Imperial exterior setup: '+error); }


  // Cosmetic effects for player aircraft. Native flight behaviour is unchanged.
  function imperialAircraftAt(game, x, y, z) {
    if (![x,y,z].every(Number.isFinite)) return null;
    for (const strike of game.air?.strikes || []) {
      const p=strike.pos;
      if (p && strike.phase!=='done' && Math.hypot(x-p.x,z-p.z)<22 && Math.abs(y-p.y)<9)
        return {owner:strike,kind:strike.craft || 'fighter'};
    }
    const ship=game.ship, p=ship?.pos;
    if (p && ship.g?.visible && ['path','descend','landed','ascend','goaround','inbound','outbound'].includes(ship.state)
        && Math.hypot(x-p.x,z-p.z)<18 && Math.abs(y-p.y)<10)
      return {owner:ship,kind:'kestrel'};
    return null;
  }
  const imperialAirLast = new WeakMap();
  function playImperialAir(kind, owner, pos) {
    if (!owner || !pos) return false;
    const now=performance.now(),channels=imperialAirLast.get(owner) || {},last=channels[kind] || {};
    const gap=kind==='rocket'?450:kind==='heavy'?155:115;
    if (now-(last.time ?? -Infinity)<gap) return true;
    const variant=last.variant==null?Math.floor(Math.random()*3):(last.variant+1+Math.floor(Math.random()*2))%3;
    try {
      const result=api.playSound('imperial_dominion_air_'+kind+'_'+variant,{
        vol:kind==='rocket'?.58:kind==='heavy'?.60:.52,rate:1,x:pos.x,z:pos.z
      });
      if(result===false)return false;
      channels[kind]={time:now,variant};
      imperialAirLast.set(owner,channels);
      return true;
    } catch { return false; }
  }
  try {
    const wrappedAirSound=new WeakSet();
    api.registerSystem({name:'imperialAircraftAudio',every:.5,update(game) {
      const sound=game.sound;
      if (!sound || typeof sound.shot!=='function' || wrappedAirSound.has(sound)) return;
      const original=sound.shot;
      sound.shot=function(key,pos,source,...rest) {
        if (!source && ['mg','hmg','autocannon'].includes(key) && pos) {
          const air=imperialAircraftAt(game,pos.x,pos.y,pos.z);
          if (air) {
            const size=key==='autocannon'||['gunship','bomber','heavyLander'].includes(air.kind)? 'heavy'
              :air.kind==='kestrelLight' && key!=='hmg'?'light':'medium';
            if (playImperialAir(size,air.owner,pos)) {
              this.onShot?.(key,pos);
              return;
            }
          }
        }
        return original.call(this,key,pos,source,...rest);
      };
      wrappedAirSound.add(sound);
    }});
  } catch(error) { api.warn('Imperial aircraft audio: '+error); }

  // TIE Fighter screech while a fighter is flying (patrols and strikes). Cosmetic only.
  try {
    const screechNext=new WeakMap();
    let screechGlobal=0,screechLast=-1;
    const isFighter=o=>o && typeof o==='object' && o.pos && Number.isFinite(o.pos.x) && Number.isFinite(o.pos.z)
      && ['fighter','kite'].includes(String(o.craft||o.kind||o.type||'').toLowerCase())
      && o.phase!=='done' && !o.dead && !o.destroyed && o.state!=='done';
    api.registerSystem({name:'imperialTieScreech',every:.5,update(game) {
      const air=game?.air; if(!air) return;
      const now=performance.now(), list=[];
      for(const value of Object.values(air)) {
        if(!Array.isArray(value)) continue;
        for(const item of value) if(isFighter(item)) list.push(item);
      }
      if(!list.length || now-screechGlobal<1400) return;
      for(const craft of list) {
        let due=screechNext.get(craft);
        if(due==null) { screechNext.set(craft,now+300+Math.random()*1800); continue; }
        if(now<due) continue;
        let variant=Math.floor(Math.random()*3); if(variant===screechLast) variant=(variant+1)%3;
        try {
          const r=api.playSound('imperial_dominion_air_screech_'+variant,{vol:.5,rate:.94+Math.random()*.14,x:craft.pos.x,z:craft.pos.z});
          if(r!==false) { screechLast=variant; screechGlobal=now; }
        } catch (_) {}
        screechNext.set(craft,now+4500+Math.random()*5500);
        break;
      }
    }});
  } catch(error) { api.warn('Imperial TIE screech: '+error); }

  // Cosmetic tracer colours. Preserve all positions and other effect arguments.
  try {
    const wrapped = new WeakSet();
    let tracerCount = 0;
    api.registerSystem({ name: 'imperialTracerColours', every: 0.5, update(game) {
      const fx = game && game.fx;
      if (!fx || typeof fx.tracer !== 'function' || wrapped.has(fx)) return;
      const original = fx.tracer;
      fx.tracer = function(...args) {
        const nativeColour=args[6];
        const airColours=[16756816,16760928,16765040,16760944,16752736];
        const air=airColours.includes(nativeColour) && imperialAircraftAt(game,args[0],args[1],args[2]);
        if (air) {
          args[6]=0x48ff78;
          if (nativeColour===16752736) playImperialAir('rocket',air.owner,{x:args[0],z:args[2]});
        } else args[6] = (++tracerCount % 2) ? 0x48ff78 : 0xff354e;
        return original.apply(this, args);
      };
      if (typeof fx.muzzle==='function' && typeof fx.flash==='function') {
        const muzzle=fx.muzzle,boost=fx.boost;
        let airMuzzle=false;
        fx.muzzle=function(...args) {
          airMuzzle=!!imperialAircraftAt(game,args[0],args[1],args[2]);
          if(airMuzzle) { this.flash(args[0],args[1],args[2],Math.min(2,args[5]||1),0x66ff88); return; }
          return muzzle.apply(this,args);
        };
        if(typeof boost==='function') fx.boost=function(...args) {
          if(airMuzzle) { airMuzzle=false; return; }
          return boost.apply(this,args);
        };
      }
      wrapped.add(fx);
    }});
  } catch (error) { api.warn('Imperial tracer colours: ' + error); }

  const menuStyle = document.createElement("style");
  menuStyle.textContent = "body .menu-root.title.home { background-image: linear-gradient(90deg, rgba(8,14,22,.65), rgba(8,14,22,.15) 45%, transparent 70%), url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIHNsaWNlIj48ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJza3kiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzA3MGUxOSIvPjxzdG9wIG9mZnNldD0iLjY1IiBzdG9wLWNvbG9yPSIjMjYzODQ5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNjA3MzgxIi8+PC9saW5lYXJHcmFkaWVudD4KPHJhZGlhbEdyYWRpZW50IGlkPSJzdW4iPjxzdG9wIHN0b3AtY29sb3I9IiNmZmY4ZGMiIHN0b3Atb3BhY2l0eT0iLjk1Ii8+PHN0b3Agb2Zmc2V0PSIuMTIiIHN0b3AtY29sb3I9IiNlOWNlOWQiIHN0b3Atb3BhY2l0eT0iLjY1Ii8+PHN0b3Agb2Zmc2V0PSIuNDUiIHN0b3AtY29sb3I9IiM5YmJiZDEiIHN0b3Atb3BhY2l0eT0iLjIyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjN2FhNWNkIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBsYW5ldCIgeDI9Ii4xMiIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM2ZTg5OTciLz48c3RvcCBvZmZzZXQ9Ii4wOSIgc3RvcC1jb2xvcj0iIzM3NGM1YSIvPjxzdG9wIG9mZnNldD0iLjMyIiBzdG9wLWNvbG9yPSIjMWMzMDNlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGExNTIyIi8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJhdG1vIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNhZWQ3ZTkiIHN0b3Atb3BhY2l0eT0iLjg1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNTk4YmFiIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InNoYWRlIiB4Mj0iMSIgeTI9Ii4xNSI+PHN0b3Agc3RvcC1jb2xvcj0iIzA4MGUxNyIgc3RvcC1vcGFjaXR5PSIuODUiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMDgwZTE3IiBzdG9wLW9wYWNpdHk9Ii4yMiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA4MGUxNyIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD4KPGNsaXBQYXRoIGlkPSJwbGFuZXRDbGlwIj48cGF0aCBkPSJNLTgwIDYyNiBROTEwIDI5NyAyMDAwIDU4MSBMMjAwMCAxMTIwIEgtODBaIi8+PC9jbGlwUGF0aD4KPC9kZWZzPjxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9InVybCgjc2t5KSIvPjxjaXJjbGUgY3g9IjUwNi45IiBjeT0iNTM5LjgiIHI9IjAuODUiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNTYiLz48Y2lyY2xlIGN4PSI5MzQuNyIgY3k9IjIwLjYiIHI9IjAuOTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTIiLz48Y2lyY2xlIGN4PSIxNDUwLjAiIGN5PSI5OS44IiByPSIxLjI4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg3Ii8+PGNpcmNsZSBjeD0iMjI0LjEiIGN5PSIxNzEuOSIgcj0iMC40MyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNiIvPjxjaXJjbGUgY3g9IjE4OTUuOSIgY3k9IjUyNi4zIiByPSIxLjM5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM5Ii8+PGNpcmNsZSBjeD0iMjYwLjEiIGN5PSIyOTkuNSIgcj0iMS4yMSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4zNiIvPjxjaXJjbGUgY3g9IjU1OS4zIiBjeT0iNTY1LjkiIHI9IjEuMTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjkiLz48Y2lyY2xlIGN4PSIxMjIuMSIgY3k9IjEyLjYiIHI9IjAuODgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDMiLz48Y2lyY2xlIGN4PSI0OTYuNiIgY3k9IjQyOC4zIiByPSIxLjA2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY0Ii8+PGNpcmNsZSBjeD0iMzg1LjMiIGN5PSI0NDAuNyIgcj0iMC42NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yMiIvPjxjaXJjbGUgY3g9IjE0MTMuOSIgY3k9IjU1OS4wIiByPSIxLjQ1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjczIi8+PGNpcmNsZSBjeD0iMTcxNy41IiBjeT0iMTcxLjciIHI9IjAuNTciIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMjUiLz48Y2lyY2xlIGN4PSIzNTAuNCIgY3k9IjUyNy4xIiByPSIxLjE2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYzIi8+PGNpcmNsZSBjeD0iMzI0LjQiIGN5PSI1NTEuNiIgcj0iMC45MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yOSIvPjxjaXJjbGUgY3g9IjYwOS4zIiBjeT0iNjMuMyIgcj0iMC40NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44OSIvPjxjaXJjbGUgY3g9IjE0MzYuNiIgY3k9IjUxNS42IiByPSIwLjQxIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjg5Ii8+PGNpcmNsZSBjeD0iMTA4LjAiIGN5PSIzOTEuNiIgcj0iMC43NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOCIvPjxjaXJjbGUgY3g9IjY0MS44IiBjeT0iNDkxLjMiIHI9IjAuNTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzMiLz48Y2lyY2xlIGN4PSI2OTEuOSIgY3k9IjQuMCIgcj0iMS4xMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNyIvPjxjaXJjbGUgY3g9IjE0MzMuOCIgY3k9IjM1NS42IiByPSIwLjY4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUxIi8+PGNpcmNsZSBjeD0iNDA3LjkiIGN5PSI0Ni4yIiByPSIwLjkzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcwIi8+PGNpcmNsZSBjeD0iNTg4LjkiIGN5PSI1OS44IiByPSIxLjQwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc1Ii8+PGNpcmNsZSBjeD0iNDE2LjIiIGN5PSI0NjUuNyIgcj0iMS4zMCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42OCIvPjxjaXJjbGUgY3g9IjM0My4xIiBjeT0iNzAuMiIgcj0iMS4xNyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41MCIvPjxjaXJjbGUgY3g9IjEyNTkuMCIgY3k9IjQ2OC4zIiByPSIwLjQzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iNjg2LjkiIGN5PSI1NDIuNCIgcj0iMC42NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NSIvPjxjaXJjbGUgY3g9IjQwLjMiIGN5PSIyMzcuMyIgcj0iMC41MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NiIvPjxjaXJjbGUgY3g9IjI5MS4xIiBjeT0iMjIzLjQiIHI9IjAuNTkiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzIiLz48Y2lyY2xlIGN4PSI3MzcuMiIgY3k9IjMyMy4xIiByPSIwLjk2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcwIi8+PGNpcmNsZSBjeD0iODI3LjkiIGN5PSI2Ny45IiByPSIwLjU2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU5Ii8+PGNpcmNsZSBjeD0iNTcxLjYiIGN5PSI4MS4yIiByPSIwLjYwIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjg1Ii8+PGNpcmNsZSBjeD0iMzIxLjkiIGN5PSIzOTYuNSIgcj0iMC40NyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NSIvPjxjaXJjbGUgY3g9IjEwMjcuMCIgY3k9IjIzNy4zIiByPSIwLjY5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg3Ii8+PGNpcmNsZSBjeD0iMTcyMS40IiBjeT0iNDU4LjQiIHI9IjAuNTAiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNTMiLz48Y2lyY2xlIGN4PSIxMzExLjciIGN5PSIyOTMuMSIgcj0iMS4wOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjYyNC4yIiBjeT0iOTMuMSIgcj0iMC44NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44OCIvPjxjaXJjbGUgY3g9IjE0MzcuNyIgY3k9IjQwOC4yIiByPSIwLjYwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjMwIi8+PGNpcmNsZSBjeD0iNzE4LjYiIGN5PSI3Mi4zIiByPSIwLjU3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iNTMwLjQiIGN5PSIzNjUuNyIgcj0iMC41MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MCIvPjxjaXJjbGUgY3g9IjE4OS42IiBjeT0iMjMwLjUiIHI9IjAuNTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjgiLz48Y2lyY2xlIGN4PSI3NDIuNSIgY3k9IjI4My42IiByPSIwLjUwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY2Ii8+PGNpcmNsZSBjeD0iNDAzLjEiIGN5PSIyOTQuMiIgcj0iMS40MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNSIvPjxjaXJjbGUgY3g9IjczOS4zIiBjeT0iMTU2LjYiIHI9IjEuMDciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzEiLz48Y2lyY2xlIGN4PSIxNzMzLjYiIGN5PSI0NTIuMiIgcj0iMC43MyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MiIvPjxjaXJjbGUgY3g9Ijk1NC4xIiBjeT0iNzEuOSIgcj0iMC44OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NiIvPjxjaXJjbGUgY3g9IjgxOS4wIiBjeT0iNDU5LjIiIHI9IjEuNDMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzQiLz48Y2lyY2xlIGN4PSIxMzE0LjgiIGN5PSIzOTguNSIgcj0iMC40NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NSIvPjxjaXJjbGUgY3g9IjE3MDcuNSIgY3k9IjE3OS4zIiByPSIwLjUzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcwIi8+PGNpcmNsZSBjeD0iMTI4Mi44IiBjeT0iNTY1LjgiIHI9IjEuNDMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTciLz48Y2lyY2xlIGN4PSI0NDUuNCIgY3k9IjI4LjgiIHI9IjAuNzciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODQiLz48Y2lyY2xlIGN4PSIxMDAuMiIgY3k9IjUyOS4xIiByPSIwLjU2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcxIi8+PGNpcmNsZSBjeD0iMTMxMy41IiBjeT0iNjEuNSIgcj0iMS4yMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjMwOS45IiBjeT0iMTgzLjUiIHI9IjAuNzgiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNzQiLz48Y2lyY2xlIGN4PSI3ODcuOCIgY3k9IjE5MC43IiByPSIxLjExIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU1Ii8+PGNpcmNsZSBjeD0iMTEzNy42IiBjeT0iNTExLjYiIHI9IjAuNDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDMiLz48Y2lyY2xlIGN4PSIzMC40IiBjeT0iNTkuMSIgcj0iMS4wMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MiIvPjxjaXJjbGUgY3g9IjE4NDUuNiIgY3k9IjI0My4yIiByPSIwLjk2IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjI0Ii8+PGNpcmNsZSBjeD0iMzM2LjYiIGN5PSI0Ny4zIiByPSIxLjAyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU4Ii8+PGNpcmNsZSBjeD0iMTE5OS4xIiBjeT0iMzQ4LjgiIHI9IjAuOTAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzAiLz48Y2lyY2xlIGN4PSI4NDEuNiIgY3k9IjIyMi42IiByPSIxLjAzIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iMTIyMC43IiBjeT0iNTYyLjQiIHI9IjAuNTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzgiLz48Y2lyY2xlIGN4PSI2MDIuMiIgY3k9IjM2Ny40IiByPSIwLjQxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUxIi8+PGNpcmNsZSBjeD0iMTIyNi42IiBjeT0iMjU2LjkiIHI9IjAuMzYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjMiLz48Y2lyY2xlIGN4PSIxMTU1LjQiIGN5PSIxMTYuNiIgcj0iMC43OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMCIvPjxjaXJjbGUgY3g9IjI4My4xIiBjeT0iMTAzLjUiIHI9IjAuNzYiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjUiLz48Y2lyY2xlIGN4PSIxMzM3LjciIGN5PSI5MS40IiByPSIwLjY4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQzIi8+PGNpcmNsZSBjeD0iOTUyLjQiIGN5PSI0Ny4zIiByPSIwLjUyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgwIi8+PGNpcmNsZSBjeD0iMTQ4Ni43IiBjeT0iMzg4LjIiIHI9IjAuODUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODkiLz48Y2lyY2xlIGN4PSI4LjYiIGN5PSI0MjguMyIgcj0iMC45NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44OSIvPjxjaXJjbGUgY3g9IjkzNy4yIiBjeT0iNTYxLjEiIHI9IjEuMDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjUiLz48Y2lyY2xlIGN4PSI3MjcuNyIgY3k9IjM5Ny4wIiByPSIwLjgzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg5Ii8+PGNpcmNsZSBjeD0iMTA5MC44IiBjeT0iNDMzLjQiIHI9IjAuNDciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTAiLz48Y2lyY2xlIGN4PSI3NTUuNyIgY3k9IjE4Mi4yIiByPSIwLjc0IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iMTIwMi4xIiBjeT0iOTcuNiIgcj0iMS4yNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjUxMS44IiBjeT0iMjgxLjEiIHI9IjAuNjMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjIiLz48Y2lyY2xlIGN4PSIxMzguNSIgY3k9IjUwNS40IiByPSIwLjU1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM0Ii8+PGNpcmNsZSBjeD0iMzU1LjYiIGN5PSIzMTMuMSIgcj0iMC40MyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MCIvPjxjaXJjbGUgY3g9Ijc4NC4wIiBjeT0iNDU0LjEiIHI9IjAuNjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSIxODA5LjIiIGN5PSIzNzIuOCIgcj0iMC44NSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44MiIvPjxjaXJjbGUgY3g9IjE2MjQuNSIgY3k9IjIyMy41IiByPSIwLjM4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iMTgyNS41IiBjeT0iNTUxLjQiIHI9IjEuMzEiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzAiLz48Y2lyY2xlIGN4PSI0OTMuOSIgY3k9IjczLjIiIHI9IjAuNzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIxNTQ3LjgiIGN5PSIxMjkuNyIgcj0iMC42NCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41NiIvPjxjaXJjbGUgY3g9IjkxNS43IiBjeT0iNDAyLjIiIHI9IjEuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSI3MzcuMyIgY3k9IjMwMi42IiByPSIwLjgxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg0Ii8+PGNpcmNsZSBjeD0iMTkwOS4xIiBjeT0iNTE3LjUiIHI9IjAuODIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSI1LjEiIGN5PSIzNjYuNiIgcj0iMS40NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yOSIvPjxjaXJjbGUgY3g9IjEyNTMuMSIgY3k9IjQ0My43IiByPSIxLjA1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY5Ii8+PGNpcmNsZSBjeD0iMTQ3MC4xIiBjeT0iMTUwLjIiIHI9IjEuNDUiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIzODYuNCIgY3k9IjE1MS40IiByPSIwLjY1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQxIi8+PGNpcmNsZSBjeD0iMTIxNC4xIiBjeT0iNDU4LjYiIHI9IjEuMTMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDkiLz48Y2lyY2xlIGN4PSIxODM0LjgiIGN5PSIyMDcuNyIgcj0iMS4wNyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC43MyIvPjxjaXJjbGUgY3g9IjY5Ny4wIiBjeT0iMzA5LjciIHI9IjAuNjgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTIiLz48Y2lyY2xlIGN4PSI5NTIuNyIgY3k9IjE2LjkiIHI9IjEuMjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODQiLz48Y2lyY2xlIGN4PSIxMTkuMSIgY3k9IjU1MC4yIiByPSIwLjk2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQzIi8+PGNpcmNsZSBjeD0iMTU5MC41IiBjeT0iMjcuOSIgcj0iMS4xNCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjE3MzYuNiIgY3k9IjQ5NC41IiByPSIwLjU4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcxIi8+PGNpcmNsZSBjeD0iMTU0MS41IiBjeT0iMjU0LjAiIHI9IjAuNTAiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjQiLz48Y2lyY2xlIGN4PSIxMTUwLjQiIGN5PSI0NzguMSIgcj0iMS4xNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44MyIvPjxjaXJjbGUgY3g9Ijc5OS4xIiBjeT0iOTQuMiIgcj0iMC42NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MSIvPjxjaXJjbGUgY3g9Ijk5OC45IiBjeT0iOTcuNyIgcj0iMC40OSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC45MiIvPjxjaXJjbGUgY3g9IjE4MDcuNyIgY3k9IjMyNy4yIiByPSIwLjM2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc2Ii8+PGNpcmNsZSBjeD0iODguMyIgY3k9IjM2OS40IiByPSIxLjQwIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iNDU2LjYiIGN5PSI1NjMuNSIgcj0iMC40NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MyIvPjxjaXJjbGUgY3g9IjE1MTUuMSIgY3k9IjE5LjEiIHI9IjAuNzEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjkiLz48Y2lyY2xlIGN4PSIyMjcuOSIgY3k9IjUwMS42IiByPSIwLjgzIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjMzIi8+PGNpcmNsZSBjeD0iMTcyNy4wIiBjeT0iMzcuOCIgcj0iMC43MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9IjE3MDcuNCIgY3k9IjQ4My45IiByPSIwLjc1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI0Ii8+PGNpcmNsZSBjeD0iMTUwMi40IiBjeT0iMTk0LjAiIHI9IjEuMzEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzMiLz48Y2lyY2xlIGN4PSIyNzguNSIgY3k9IjQ0NC41IiByPSIwLjQwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjIyIi8+PGNpcmNsZSBjeD0iNDA3LjEiIGN5PSIxNDMuOCIgcj0iMS4xNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NyIvPjxjaXJjbGUgY3g9IjQ0Ni4yIiBjeT0iMzEuNSIgcj0iMS4yMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MiIvPjxjaXJjbGUgY3g9IjQ3Mi42IiBjeT0iMTM4LjgiIHI9IjEuMTIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDgiLz48Y2lyY2xlIGN4PSI4ODAuMSIgY3k9IjkzLjAiIHI9IjEuMjMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTYiLz48Y2lyY2xlIGN4PSI3MjguMyIgY3k9IjI0Ni45IiByPSIxLjEzIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjY4Ii8+PGNpcmNsZSBjeD0iMTQ4Mi42IiBjeT0iNDM3LjMiIHI9IjAuODQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjEiLz48Y2lyY2xlIGN4PSI1OTUuNSIgY3k9IjI3NS4xIiByPSIwLjQ4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY2Ii8+PGNpcmNsZSBjeD0iNTM5LjQiIGN5PSI4Ni44IiByPSIwLjQ3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU2Ii8+PGNpcmNsZSBjeD0iNzEwLjYiIGN5PSI0MjEuOCIgcj0iMC45MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44MiIvPjxjaXJjbGUgY3g9IjMzNy40IiBjeT0iMTE5LjkiIHI9IjEuMjUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzciLz48Y2lyY2xlIGN4PSI3MDYuNiIgY3k9IjIzMS40IiByPSIxLjIyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY2Ii8+PGNpcmNsZSBjeD0iOTM3LjEiIGN5PSIzNTIuMiIgcj0iMC45MiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4zNSIvPjxjaXJjbGUgY3g9IjMxNi4xIiBjeT0iMTM5LjYiIHI9IjEuNDIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTYiLz48Y2lyY2xlIGN4PSIyNjAuNSIgY3k9IjQ5Ni4xIiByPSIxLjE5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjkxIi8+PGNpcmNsZSBjeD0iMjguNyIgY3k9IjE1MS41IiByPSIxLjEwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg2Ii8+PGNpcmNsZSBjeD0iMzMuNiIgY3k9IjEyMi42IiByPSIwLjc2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgzIi8+PGNpcmNsZSBjeD0iNzk4LjYiIGN5PSIyMzIuMiIgcj0iMC41MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43OSIvPjxjaXJjbGUgY3g9IjYxLjAiIGN5PSIzMTkuOCIgcj0iMC45OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9IjM1OC45IiBjeT0iMzUwLjMiIHI9IjAuNDQiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzAiLz48Y2lyY2xlIGN4PSIxNzIxLjAiIGN5PSI1NDMuNyIgcj0iMC41NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MSIvPjxjaXJjbGUgY3g9IjExNTQuMSIgY3k9IjIxNi42IiByPSIwLjM4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI3Ii8+PGNpcmNsZSBjeD0iMTc4LjciIGN5PSIyODcuOCIgcj0iMS4wNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjE3MDguOCIgY3k9IjUwMy45IiByPSIwLjY0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYyIi8+PGNpcmNsZSBjeD0iNDEyLjAiIGN5PSIzMjcuNSIgcj0iMS4yMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNiIvPjxjaXJjbGUgY3g9IjMzOS4zIiBjeT0iNTAwLjUiIHI9IjAuOTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzkiLz48Y2lyY2xlIGN4PSIyOC40IiBjeT0iNDY0LjkiIHI9IjEuMjAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjgiLz48Y2lyY2xlIGN4PSIzMDkuNyIgY3k9IjI2OC40IiByPSIwLjY5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ0Ii8+PGNpcmNsZSBjeD0iMTE5Ni4xIiBjeT0iMTM1LjMiIHI9IjAuNTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDUiLz48Y2lyY2xlIGN4PSI5NzEuMCIgY3k9IjMyMi4yIiByPSIwLjYxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjczIi8+PGNpcmNsZSBjeD0iNDQ1LjEiIGN5PSIxNC44IiByPSIxLjAxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjIyIi8+PGNpcmNsZSBjeD0iMjkyLjMiIGN5PSI1MTkuNSIgcj0iMS4wNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MyIvPjxjaXJjbGUgY3g9IjM1MS45IiBjeT0iMTY5LjMiIHI9IjEuNDYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjQiLz48Y2lyY2xlIGN4PSIxMDkzLjIiIGN5PSI5MS4yIiByPSIwLjg4IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjMzIi8+PGNpcmNsZSBjeD0iNTgxLjMiIGN5PSIzMTMuNiIgcj0iMS4yNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjkxMC42IiBjeT0iNTUyLjUiIHI9IjEuMjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDkiLz48Y2lyY2xlIGN4PSIxMjQ3LjMiIGN5PSIxMDAuMCIgcj0iMC45NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MSIvPjxjaXJjbGUgY3g9IjE0MDQuOCIgY3k9IjQwNi43IiByPSIxLjA3IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjg1Ii8+PGNpcmNsZSBjeD0iMjA2LjgiIGN5PSIxMjUuNiIgcj0iMS4wMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44OSIvPjxjaXJjbGUgY3g9IjM3OS43IiBjeT0iNDA5LjIiIHI9IjEuNDEiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjUiLz48Y2lyY2xlIGN4PSI5NzUuNSIgY3k9IjM0MC45IiByPSIwLjcyIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iMTM2LjQiIGN5PSI0MzUuOSIgcj0iMC40MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNyIvPjxjaXJjbGUgY3g9IjE1NTkuNSIgY3k9IjE2NS4zIiByPSIxLjM3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg4Ii8+PGNpcmNsZSBjeD0iMjc5LjAiIGN5PSI1MzguMCIgcj0iMC45MyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC43NiIvPjxjaXJjbGUgY3g9IjY3OS4wIiBjeT0iNDA1LjQiIHI9IjAuODYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzciLz48Y2lyY2xlIGN4PSI4Ni4wIiBjeT0iMTg0LjciIHI9IjAuNjYiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuODIiLz48Y2lyY2xlIGN4PSIxNTM4LjkiIGN5PSIzMDkuNyIgcj0iMC43NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NCIvPjxjaXJjbGUgY3g9IjcwOC44IiBjeT0iMjU1LjYiIHI9IjEuMDIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSI4MjkuMiIgY3k9IjQ4MS4yIiByPSIxLjIyIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjMwIi8+PGNpcmNsZSBjeD0iOTY0LjgiIGN5PSI1MDYuNyIgcj0iMC41OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NyIvPjxjaXJjbGUgY3g9IjcwLjQiIGN5PSIyMjguNyIgcj0iMS4xOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NyIvPjxjaXJjbGUgY3g9IjE4MzEuNyIgY3k9IjQ0LjgiIHI9IjEuNDIiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNzAiLz48Y2lyY2xlIGN4PSI4MTQuMSIgY3k9IjUzMS40IiByPSIwLjcwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI3Ii8+PGNpcmNsZSBjeD0iNjAxLjgiIGN5PSI1MzguOSIgcj0iMC41NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NSIvPjxjaXJjbGUgY3g9IjEwMzMuMCIgY3k9Ijk1LjEiIHI9IjEuMzEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTkiLz48Y2lyY2xlIGN4PSIxMDI4LjYiIGN5PSIzMjAuNiIgcj0iMC40OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMCIvPjxjaXJjbGUgY3g9IjE1NDEuOCIgY3k9IjQ5NC42IiByPSIwLjQ3IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjYyIi8+PGNpcmNsZSBjeD0iMjM3LjkiIGN5PSIzNzUuMiIgcj0iMS4yMCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NSIvPjxjaXJjbGUgY3g9IjE4MTcuNCIgY3k9IjQ1My45IiByPSIwLjk0IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjYzIi8+PGNpcmNsZSBjeD0iMzM4LjQiIGN5PSIyNzMuMSIgcj0iMS4xNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NyIvPjxjaXJjbGUgY3g9IjY1Mi4wIiBjeT0iMTY2LjEiIHI9IjAuODEiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNTEiLz48Y2lyY2xlIGN4PSIxOS42IiBjeT0iMzk5LjgiIHI9IjAuNTMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzYiLz48Y2lyY2xlIGN4PSI3MDYuNSIgY3k9IjQ3OS44IiByPSIwLjk2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYyIi8+PGNpcmNsZSBjeD0iOTMzLjEiIGN5PSI1MzUuNSIgcj0iMS4wMyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4zMSIvPjxjaXJjbGUgY3g9IjExMjMuNCIgY3k9IjMzOC40IiByPSIwLjM2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iODEuOSIgY3k9IjI0Ny44IiByPSIwLjgzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI2Ii8+PGNpcmNsZSBjeD0iMTgyOC41IiBjeT0iMjU3LjMiIHI9IjEuMTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODYiLz48Y2lyY2xlIGN4PSIyNTUuOSIgY3k9IjQ2MC42IiByPSIwLjcwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjMwIi8+PGNpcmNsZSBjeD0iNzg4LjMiIGN5PSI3OS4yIiByPSIxLjQ0IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjcxIi8+PGNpcmNsZSBjeD0iNTAuOCIgY3k9IjUwMC4zIiByPSIwLjk2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ3Ii8+PGNpcmNsZSBjeD0iMTc1MC42IiBjeT0iMzI1LjUiIHI9IjAuNTEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyNTUuMSIgY3k9IjMwOS42IiByPSIwLjczIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU5Ii8+PGNpcmNsZSBjeD0iMTc4NC40IiBjeT0iNTU3LjkiIHI9IjAuNjkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTQiLz48Y2lyY2xlIGN4PSIxNzk0LjQiIGN5PSIxMDUuNCIgcj0iMS4wOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44OCIvPjxjaXJjbGUgY3g9IjE3ODUuNSIgY3k9IjQxOS43IiByPSIwLjg4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQxIi8+PGNpcmNsZSBjeD0iMTA2MS4zIiBjeT0iNTU5LjciIHI9IjAuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDQiLz48Y2lyY2xlIGN4PSI3MzIuOSIgY3k9IjMyNC45IiByPSIwLjQ2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc4Ii8+PGNpcmNsZSBjeD0iMTUzNC43IiBjeT0iMzI3LjEiIHI9IjAuOTQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDMiLz48Y2lyY2xlIGN4PSIzMTkuNiIgY3k9IjU0LjgiIHI9IjEuNDAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTEiLz48Y2lyY2xlIGN4PSIxMDE5LjciIGN5PSIzNzEuMyIgcj0iMS4yMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NSIvPjxjaXJjbGUgY3g9IjE1NTQuMCIgY3k9IjE1MC41IiByPSIwLjYyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iMTQ3LjMiIGN5PSI1MjAuMSIgcj0iMC41OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42OCIvPjxjaXJjbGUgY3g9IjU5Mi41IiBjeT0iMzE4LjAiIHI9IjAuNjciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTIiLz48Y2lyY2xlIGN4PSIxNDI2LjMiIGN5PSIyNDUuNiIgcj0iMC45MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MiIvPjxjaXJjbGUgY3g9IjExNDguOSIgY3k9IjMzMS40IiByPSIxLjI4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYxIi8+PGNpcmNsZSBjeD0iMTQ0MS45IiBjeT0iMjM2LjQiIHI9IjAuOTIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI3MTkuNSIgY3k9IjExMS43IiByPSIxLjA5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU3Ii8+PGNpcmNsZSBjeD0iMTM1OC40IiBjeT0iMzY4LjMiIHI9IjEuMzEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjciLz48Y2lyY2xlIGN4PSI0MTguOSIgY3k9IjMwNy4xIiByPSIxLjI0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ4Ii8+PGNpcmNsZSBjeD0iMTMzMS4wIiBjeT0iODYuNCIgcj0iMS4wMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjQyNC41IiBjeT0iMTc4LjkiIHI9IjAuOTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjYiLz48Y2lyY2xlIGN4PSIxMTEwLjQiIGN5PSI1MjUuMCIgcj0iMC42NiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41MCIvPjxjaXJjbGUgY3g9IjE0MTEuNCIgY3k9IjMwOS41IiByPSIwLjY4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgyIi8+PGNpcmNsZSBjeD0iNzguNSIgY3k9IjE4Ni4zIiByPSIwLjQ5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI0Ii8+PGNpcmNsZSBjeD0iMTgzNi42IiBjeT0iNDU1LjEiIHI9IjEuNDIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODEiLz48Y2lyY2xlIGN4PSI1ODIuNSIgY3k9IjIwOS41IiByPSIwLjkyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc3Ii8+PGNpcmNsZSBjeD0iMTc4Mi40IiBjeT0iMzUyLjIiIHI9IjAuNDYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjciLz48Y2lyY2xlIGN4PSIxMTc4LjAiIGN5PSIyOTguNyIgcj0iMC43MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NyIvPjxjaXJjbGUgY3g9IjEzNzYuNCIgY3k9IjM3Ni45IiByPSIwLjkzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjIyIi8+PGNpcmNsZSBjeD0iNTc1LjEiIGN5PSI1MzUuNSIgcj0iMS40MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NiIvPjxjaXJjbGUgY3g9IjE2Ni40IiBjeT0iNTU5LjAiIHI9IjEuMzAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTEiLz48Y2lyY2xlIGN4PSIxMjA5LjYiIGN5PSIyMTQuMiIgcj0iMC41NyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9Ijk2Ni41IiBjeT0iNTE0LjkiIHI9IjAuNzciIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNzgiLz48Y2lyY2xlIGN4PSI1Ny4wIiBjeT0iMTcuMSIgcj0iMS4wOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMyIvPjxjaXJjbGUgY3g9IjE1NjIuNyIgY3k9IjEzMS43IiByPSIxLjM2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY0Ii8+PGNpcmNsZSBjeD0iNDY2LjkiIGN5PSIyMDQuMyIgcj0iMS4zMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MCIvPjxjaXJjbGUgY3g9IjcxLjciIGN5PSI1NS4wIiByPSIxLjI0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI1Ii8+PGNpcmNsZSBjeD0iMjM3LjYiIGN5PSIzNjUuNCIgcj0iMC42OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NSIvPjxjaXJjbGUgY3g9IjgwOS4yIiBjeT0iMzgzLjAiIHI9IjAuNzMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODkiLz48Y2lyY2xlIGN4PSIxMjYyLjkiIGN5PSIzODAuMiIgcj0iMC43OCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42MyIvPjxjaXJjbGUgY3g9IjE2MDIuNyIgY3k9IjE4Mi41IiByPSIxLjQyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU1Ii8+PGNpcmNsZSBjeD0iMTc5NC40IiBjeT0iMzk5LjMiIHI9IjAuODEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjQiLz48Y2lyY2xlIGN4PSIxNDEyLjEiIGN5PSIyOTguOSIgcj0iMC40NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNiIvPjxjaXJjbGUgY3g9IjE2MjUuNyIgY3k9IjIxMS42IiByPSIxLjEyIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTgzMS4wIiBjeT0iMTk4LjAiIHI9IjAuODciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTEiLz48Y2lyY2xlIGN4PSIxMjg0LjIiIGN5PSIyMDQuNSIgcj0iMC40MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41OCIvPjxjaXJjbGUgY3g9Ijc2My40IiBjeT0iMzEuMSIgcj0iMC44MyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjI1Mi44IiBjeT0iMTc1LjUiIHI9IjEuMTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjIiLz48Y2lyY2xlIGN4PSIyMjUuNCIgY3k9IjEyMy4wIiByPSIwLjc1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI0Ii8+PGNpcmNsZSBjeD0iOTI4LjYiIGN5PSIxOTMuNSIgcj0iMC45OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9IjE4OTUuMiIgY3k9IjQ5OS4zIiByPSIwLjY1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ4Ii8+PGNpcmNsZSBjeD0iMjc1LjgiIGN5PSIyMzQuNCIgcj0iMS4xNSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MiIvPjxjaXJjbGUgY3g9IjMyMS4yIiBjeT0iMzMwLjAiIHI9IjEuMjIiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNTgiLz48Y2lyY2xlIGN4PSIzNjQuNSIgY3k9IjM4NC45IiByPSIxLjI0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUzIi8+PGNpcmNsZSBjeD0iMTAzOS43IiBjeT0iNTM5LjYiIHI9IjEuNDAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjkiLz48Y2lyY2xlIGN4PSIxNzgzLjgiIGN5PSIyNDcuNyIgcj0iMS40NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42OSIvPjxjaXJjbGUgY3g9IjkwLjIiIGN5PSIyNzEuMyIgcj0iMC45NyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9Ijg2OC4yIiBjeT0iMjMwLjUiIHI9IjAuODgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTkiLz48Y2lyY2xlIGN4PSI1ODguMiIgY3k9IjEyLjMiIHI9IjAuODIiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSI0MTYuMSIgY3k9IjE1Mi4xIiByPSIxLjQ3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgxIi8+PGNpcmNsZSBjeD0iMTQ4My44IiBjeT0iMjMzLjkiIHI9IjAuNzMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSIxMjA0LjciIGN5PSIzMy4yIiByPSIwLjU2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcwIi8+PGNpcmNsZSBjeD0iMTUxNC41IiBjeT0iMzMwLjkiIHI9IjAuNjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSIyMTQuNiIgY3k9IjE2OS45IiByPSIxLjE1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY5Ii8+PGNpcmNsZSBjeD0iMTc2LjkiIGN5PSI1MDEuMyIgcj0iMC40NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNyIvPjxjaXJjbGUgY3g9IjEyMTAuNSIgY3k9IjkuMyIgcj0iMC42MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NiIvPjxjaXJjbGUgY3g9Ijg1Ny4zIiBjeT0iMjgxLjkiIHI9IjEuMDUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDEiLz48Y2lyY2xlIGN4PSIxNDA1LjkiIGN5PSIzMDQuNCIgcj0iMS4zNiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9IjE1MDQuMSIgY3k9IjQyNC44IiByPSIxLjQwIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjUyIi8+PGNpcmNsZSBjeD0iOTAxLjgiIGN5PSIzMi45IiByPSIwLjk2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iMTEyOC41IiBjeT0iNTQwLjMiIHI9IjEuNDMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzMiLz48Y2lyY2xlIGN4PSIxMDYxLjciIGN5PSIyMzcuMyIgcj0iMC43NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MiIvPjxjaXJjbGUgY3g9IjE1MzguMSIgY3k9IjQ4LjIiIHI9IjEuMzYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSI2NTUuNiIgY3k9IjM5MS44IiByPSIwLjQ2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQzIi8+PGNpcmNsZSBjeD0iNTk3LjgiIGN5PSIyMTUuOCIgcj0iMS4yNSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNCIvPjxjaXJjbGUgY3g9IjkwOS41IiBjeT0iMzEyLjkiIHI9IjAuNjUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODYiLz48Y2lyY2xlIGN4PSIxMzc5LjUiIGN5PSIyMzYuMiIgcj0iMS4zMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44MSIvPjxjaXJjbGUgY3g9IjgxNy4wIiBjeT0iMzcuMCIgcj0iMS4xNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NyIvPjxjaXJjbGUgY3g9IjEwODUuOCIgY3k9IjI2MS4yIiByPSIwLjU0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ4Ii8+PGNpcmNsZSBjeD0iMTY4Mi44IiBjeT0iNDQ3LjkiIHI9IjEuMzIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjIiLz48Y2lyY2xlIGN4PSIzMjguMyIgY3k9IjI0My41IiByPSIxLjE4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUyIi8+PGNpcmNsZSBjeD0iMTQ3OS40IiBjeT0iMzQ5LjQiIHI9IjAuNjciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjciLz48Y2lyY2xlIGN4PSIxMjUyLjMiIGN5PSIyMTEuMiIgcj0iMS4wMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MSIvPjxjaXJjbGUgY3g9IjM1OS41IiBjeT0iMjE3LjQiIHI9IjAuNzAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjQiLz48Y2lyY2xlIGN4PSI0ODguNCIgY3k9IjM1OS42IiByPSIxLjM0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUwIi8+PGNpcmNsZSBjeD0iMTc0OS43IiBjeT0iMzYyLjUiIHI9IjAuNzQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzUiLz48Y2lyY2xlIGN4PSIxNDUyLjYiIGN5PSI1MTguNCIgcj0iMC43MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40OCIvPjxjaXJjbGUgY3g9IjEzNjEuMiIgY3k9IjkwLjAiIHI9IjAuNzYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjMiLz48Y2lyY2xlIGN4PSIxNTIuNCIgY3k9IjMwMy43IiByPSIwLjQzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM4Ii8+PGNpcmNsZSBjeD0iMjA3LjkiIGN5PSIyOTguOCIgcj0iMC40OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMCIvPjxjaXJjbGUgY3g9IjYzMC4wIiBjeT0iOTAuNiIgcj0iMC42NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NiIvPjxjaXJjbGUgY3g9IjE0MjAuNyIgY3k9IjUwOC41IiByPSIwLjc3IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjg3Ii8+PGNpcmNsZSBjeD0iMTc5OS4zIiBjeT0iMTQ2LjciIHI9IjEuMDYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzAiLz48Y2lyY2xlIGN4PSI2NzEuMCIgY3k9IjIxMy44IiByPSIwLjU4IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjYyIi8+PGNpcmNsZSBjeD0iNzU1LjYiIGN5PSI0MzkuOCIgcj0iMS4yMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NCIvPjxjaXJjbGUgY3g9IjQ2OS4yIiBjeT0iMjE0LjIiIHI9IjAuOTQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjciLz48Y2lyY2xlIGN4PSIxNDk0LjIiIGN5PSI0MjEuOCIgcj0iMC45OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9Ijk3MS4wIiBjeT0iNTkuOCIgcj0iMC43MyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yMyIvPjxjaXJjbGUgY3g9IjI0NS4wIiBjeT0iNjQuMSIgcj0iMS4wMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MCIvPjxjaXJjbGUgY3g9IjExMzMuNiIgY3k9IjQ4NS4xIiByPSIwLjg5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iMTgzOS4wIiBjeT0iNTA1LjAiIHI9IjEuMTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjUiLz48Y2lyY2xlIGN4PSI1MzcuOCIgY3k9IjIxOC42IiByPSIwLjU1IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjY0Ii8+PGNpcmNsZSBjeD0iNTAxLjIiIGN5PSI0NDUuNSIgcj0iMS4wOSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41MiIvPjxjaXJjbGUgY3g9IjIzMS43IiBjeT0iNDQyLjIiIHI9IjEuMjEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTYiLz48Y2lyY2xlIGN4PSI4NjUuNyIgY3k9IjE5Mi4wIiByPSIwLjY2IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjYzIi8+PGNpcmNsZSBjeD0iMTYxNS45IiBjeT0iNTUyLjMiIHI9IjEuMzgiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuOTEiLz48Y2lyY2xlIGN4PSIyOTUuNSIgY3k9IjE2MS4wIiByPSIwLjM2IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjc3Ii8+PGNpcmNsZSBjeD0iMTA5OC41IiBjeT0iNjguNSIgcj0iMS4wOSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4zNiIvPjxjaXJjbGUgY3g9IjE5MDEuNiIgY3k9IjQxNy4yIiByPSIwLjcyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM5Ii8+PGNpcmNsZSBjeD0iNTQ2LjEiIGN5PSIxNTIuNiIgcj0iMC42OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNiIvPjxjaXJjbGUgY3g9IjExNzQuMCIgY3k9IjQ4NS43IiByPSIwLjkzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iMTE3MC4zIiBjeT0iMzcwLjQiIHI9IjAuNjUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjciLz48Y2lyY2xlIGN4PSIxNTk1LjYiIGN5PSIzNDcuNyIgcj0iMC41MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMCIvPjxjaXJjbGUgY3g9IjU4MC45IiBjeT0iMTE1LjUiIHI9IjAuNDAiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjUiLz48Y2lyY2xlIGN4PSIxNDgyLjIiIGN5PSI0MDguNyIgcj0iMC45NSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MCIvPjxjaXJjbGUgY3g9IjE4OTkuMiIgY3k9IjUxMS4wIiByPSIwLjU0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcwIi8+PGNpcmNsZSBjeD0iMTc3LjQiIGN5PSIxOTIuMiIgcj0iMC43NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44MSIvPjxjaXJjbGUgY3g9IjEzODUuMCIgY3k9IjQwNi4zIiByPSIwLjU3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjkxIi8+PGNpcmNsZSBjeD0iMTIzNS41IiBjeT0iMTY2LjUiIHI9IjAuNjkiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuODkiLz48Y2lyY2xlIGN4PSIyMjYuNyIgY3k9IjQzOS40IiByPSIxLjI2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjMzIi8+PGNpcmNsZSBjeD0iMTY5Ny45IiBjeT0iNDAyLjEiIHI9IjAuNjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSIxNDg5LjUiIGN5PSIyNjYuMiIgcj0iMC44OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44MCIvPjxjaXJjbGUgY3g9IjIyNy4xIiBjeT0iNTAuMSIgcj0iMC40NyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOCIvPjxjaXJjbGUgY3g9IjQ2LjQiIGN5PSIxMS4xIiByPSIwLjg1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg4Ii8+PGNpcmNsZSBjeD0iMTI4MS41IiBjeT0iNTAuOCIgcj0iMC40OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMyIvPjxjaXJjbGUgY3g9IjUzMC43IiBjeT0iMzUxLjMiIHI9IjEuMzUiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNDAiLz48Y2lyY2xlIGN4PSIxMDQyLjkiIGN5PSIxOTQuMCIgcj0iMC42NiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjYuNyIgY3k9IjU1OC44IiByPSIwLjgyIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjczIi8+PGNpcmNsZSBjeD0iMTA2MC44IiBjeT0iMTcyLjciIHI9IjEuMTEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODkiLz48Y2lyY2xlIGN4PSIxMDMuNyIgY3k9IjM3OC44IiByPSIwLjU4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iMzMyLjUiIGN5PSIzNTkuNSIgcj0iMS4wOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMiIvPjxjaXJjbGUgY3g9Ijg4Mi4wIiBjeT0iMTkzLjQiIHI9IjEuMzkiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuODIiLz48Y2lyY2xlIGN4PSI5NDIuNSIgY3k9IjMxMy43IiByPSIxLjIwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg0Ii8+PGNpcmNsZSBjeD0iNjE5LjciIGN5PSI0NDguMyIgcj0iMS4yNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MyIvPjxjaXJjbGUgY3g9IjE2OC4xIiBjeT0iNS44IiByPSIxLjQ1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ0Ii8+PGNpcmNsZSBjeD0iMTM0NC4wIiBjeT0iNDc4LjYiIHI9IjEuMjQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDkiLz48Y2lyY2xlIGN4PSIxMDc1LjUiIGN5PSI1OC4zIiByPSIxLjAzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc4Ii8+PGNpcmNsZSBjeD0iMTYzOC4xIiBjeT0iOTUuNyIgcj0iMC44MiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44NiIvPjxjaXJjbGUgY3g9Ijc1OS40IiBjeT0iMjI1LjQiIHI9IjAuODUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODQiLz48Y2lyY2xlIGN4PSIxMzYyLjIiIGN5PSI4NS41IiByPSIxLjA4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iMTUzMS4xIiBjeT0iMzQyLjQiIHI9IjEuNDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDYiLz48Y2lyY2xlIGN4PSIxODIuOSIgY3k9IjExNC44IiByPSIwLjU5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjMxIi8+PGNpcmNsZSBjeD0iMTU1Ni4xIiBjeT0iMTQyLjAiIHI9IjAuNzEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSIzMDMuNiIgY3k9IjE5NC45IiByPSIxLjA2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU2Ii8+PGNpcmNsZSBjeD0iNTQ0LjciIGN5PSI2OS4yIiByPSIwLjc5IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjcxIi8+PGNpcmNsZSBjeD0iMTIzMy41IiBjeT0iMzQ3LjYiIHI9IjEuMjQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzMiLz48Y2lyY2xlIGN4PSIxNzY2LjYiIGN5PSI0NjMuMyIgcj0iMC43OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MSIvPjxjaXJjbGUgY3g9IjMyMS45IiBjeT0iMzg4LjciIHI9IjEuMDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDUiLz48Y2lyY2xlIGN4PSI4MjkuNCIgY3k9IjIyNC4wIiByPSIwLjc4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc1Ii8+PGNpcmNsZSBjeD0iMTI5OS41IiBjeT0iNDczLjgiIHI9IjEuMjUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjYiLz48Y2lyY2xlIGN4PSIxNDAzLjkiIGN5PSIyMzIuNiIgcj0iMS4xMCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MSIvPjxjaXJjbGUgY3g9IjExNDUuOSIgY3k9IjM5Mi4yIiByPSIxLjA2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc0Ii8+PGNpcmNsZSBjeD0iMTMxMS44IiBjeT0iNDYwLjgiIHI9IjEuNDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODciLz48Y2lyY2xlIGN4PSI1NTAuNiIgY3k9IjEzNS43IiByPSIwLjQ0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYxIi8+PGNpcmNsZSBjeD0iNjA4LjkiIGN5PSIzMjQuNSIgcj0iMC44OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOSIvPjxjaXJjbGUgY3g9IjE2NTcuOSIgY3k9IjM3NS44IiByPSIwLjY3IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjIzIi8+PGNpcmNsZSBjeD0iMTE5LjIiIGN5PSI2OC44IiByPSIxLjI0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY4Ii8+PGNpcmNsZSBjeD0iMTUzMC4yIiBjeT0iMTMuNCIgcj0iMS4yNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44MiIvPjxjaXJjbGUgY3g9IjEyMzkuMyIgY3k9IjE0LjgiIHI9IjAuNDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDUiLz48Y2lyY2xlIGN4PSIxMDkwLjQiIGN5PSI3MC45IiByPSIwLjg4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI3Ii8+PGNpcmNsZSBjeD0iNTY5LjIiIGN5PSI1NTAuMyIgcj0iMS4xOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOCIvPjxjaXJjbGUgY3g9Ijk2My43IiBjeT0iNDczLjEiIHI9IjAuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODkiLz48Y2lyY2xlIGN4PSIxNzU2LjciIGN5PSI0NTQuOSIgcj0iMC41NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjgzMy4yIiBjeT0iNTI0LjEiIHI9IjAuNTMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzUiLz48Y2lyY2xlIGN4PSI4NzAuNyIgY3k9IjM0MC41IiByPSIwLjgwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ0Ii8+PGNpcmNsZSBjeD0iODUxLjQiIGN5PSIyNTYuMiIgcj0iMC42OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41OSIvPjxjaXJjbGUgY3g9IjE4NzkuNiIgY3k9IjUyNi43IiByPSIwLjgwIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjgxIi8+PGNpcmNsZSBjeD0iNjM5LjMiIGN5PSI0ODAuNSIgcj0iMC44MyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MSIvPjxjaXJjbGUgY3g9IjU2Ny4zIiBjeT0iMjc2LjMiIHI9IjAuODIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjIiLz48Y2lyY2xlIGN4PSIyMzUuMCIgY3k9Ijk4LjQiIHI9IjEuMDAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTkiLz48Y2lyY2xlIGN4PSIxMzEzLjkiIGN5PSIzMzAuNyIgcj0iMC4zOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NiIvPjxjaXJjbGUgY3g9Ijc4MC4yIiBjeT0iNTMuNiIgcj0iMC40NSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40OSIvPjxjaXJjbGUgY3g9IjE1NTEuNiIgY3k9IjM3MC4zIiByPSIwLjQ0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM0Ii8+PGNpcmNsZSBjeD0iNTQ5LjEiIGN5PSIzNTAuNyIgcj0iMS4xMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41NCIvPjxjaXJjbGUgY3g9IjM5MC4xIiBjeT0iMzUwLjYiIHI9IjEuMjkiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuODAiLz48Y2lyY2xlIGN4PSIxMDYxLjEiIGN5PSI1MzguNiIgcj0iMS40MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MCIvPjxjaXJjbGUgY3g9IjExNjMuMCIgY3k9IjUxMS40IiByPSIxLjI5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg1Ii8+PGNpcmNsZSBjeD0iMzQ3LjMiIGN5PSI1OC4yIiByPSIwLjg0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg1Ii8+PGNpcmNsZSBjeD0iMTMxNy4yIiBjeT0iNDMyLjUiIHI9IjAuNTciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjMiLz48Y2lyY2xlIGN4PSIxNTI0LjciIGN5PSIyMDEuMyIgcj0iMS4xNiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44MCIvPjxjaXJjbGUgY3g9IjMxNS42IiBjeT0iMTgzLjYiIHI9IjAuMzUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTUiLz48Y2lyY2xlIGN4PSIxNzUyLjAiIGN5PSI1MzEuNSIgcj0iMS4zMSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MCIvPjxjaXJjbGUgY3g9IjE1NjMuNSIgY3k9IjEzLjgiIHI9IjAuNDMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTciLz48Y2lyY2xlIGN4PSI1NTUuMCIgY3k9IjI2NS4xIiByPSIwLjM1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY4Ii8+PGNpcmNsZSBjeD0iMTY5LjAiIGN5PSI0MTguNiIgcj0iMS4zMyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4yMyIvPjxjaXJjbGUgY3g9IjE1MzguOSIgY3k9IjYxLjgiIHI9IjEuMzMiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNzUiLz48Y2lyY2xlIGN4PSIxNTQuNyIgY3k9IjM4LjMiIHI9IjAuNDgiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjMiLz48Y2lyY2xlIGN4PSI5LjgiIGN5PSIxMjEuMiIgcj0iMC40MCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41MiIvPjxjaXJjbGUgY3g9IjE2NTEuMCIgY3k9IjUxMC4zIiByPSIxLjM1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg0Ii8+PGNpcmNsZSBjeD0iMTY4NS45IiBjeT0iMjAxLjgiIHI9IjAuNjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDIiLz48Y2lyY2xlIGN4PSIxNjc4LjAiIGN5PSIyOTYuOSIgcj0iMS4yNiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44OCIvPjxjaXJjbGUgY3g9IjYxMy44IiBjeT0iMjYyLjYiIHI9IjAuNDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODgiLz48Y2lyY2xlIGN4PSIxNTAxLjgiIGN5PSI0MDAuMSIgcj0iMS4wNiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MSIvPjxjaXJjbGUgY3g9IjE3MzYuNCIgY3k9IjI4NS42IiByPSIxLjM5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU2Ii8+PGNpcmNsZSBjeD0iMTM0NC4zIiBjeT0iMzIzLjQiIHI9IjAuNjMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTQiLz48Y2lyY2xlIGN4PSIxMTkuNSIgY3k9IjIyOS40IiByPSIxLjA5IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjQ2Ii8+PGNpcmNsZSBjeD0iMTEwLjAiIGN5PSI0MDcuNiIgcj0iMS4yMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yOSIvPjxjaXJjbGUgY3g9IjEwODcuMCIgY3k9IjMyNS45IiByPSIxLjAzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iMjE2LjIiIGN5PSIxNTEuNiIgcj0iMC42NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MyIvPjxjaXJjbGUgY3g9IjE0NjguNSIgY3k9IjkxLjkiIHI9IjAuODkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTAiLz48Y2lyY2xlIGN4PSI0MTEuMCIgY3k9IjM3OS41IiByPSIwLjY0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQzIi8+PGNpcmNsZSBjeD0iMTM4OS4yIiBjeT0iNzguMCIgcj0iMS4yOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43OCIvPjxjaXJjbGUgY3g9IjM1My4yIiBjeT0iMjI5LjAiIHI9IjEuMjMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjkiLz48Y2lyY2xlIGN4PSIyNjIuMSIgY3k9IjQ1NS4xIiByPSIxLjQwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ5Ii8+PGNpcmNsZSBjeD0iNjM2LjkiIGN5PSI0NzYuNiIgcj0iMC43NSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42OCIvPjxjaXJjbGUgY3g9IjE2NTYuMCIgY3k9IjQ0MS42IiByPSIxLjAxIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjY2Ii8+PGNpcmNsZSBjeD0iMTE0NC4yIiBjeT0iNDk1LjUiIHI9IjEuMTMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDQiLz48Y2lyY2xlIGN4PSI1MS4yIiBjeT0iMTAzLjYiIHI9IjEuMDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSIxNDY4LjAiIGN5PSIyNTcuMiIgcj0iMC43NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9IjI2Mi43IiBjeT0iNDA1LjgiIHI9IjEuMjkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjYiLz48Y2lyY2xlIGN4PSIxMjk2LjAiIGN5PSI0ODkuNSIgcj0iMC45OCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4zMiIvPjxjaXJjbGUgY3g9Ijc1NC45IiBjeT0iMjM3LjciIHI9IjEuMzQiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSI2MTcuMCIgY3k9IjI3MS40IiByPSIxLjQyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcyIi8+PGNpcmNsZSBjeD0iMTIzMS42IiBjeT0iNTU0LjUiIHI9IjAuNTkiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIxODI5LjgiIGN5PSIyMDUuMyIgcj0iMC40MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNyIvPjxjaXJjbGUgY3g9Ijc5LjYiIGN5PSI0NTQuNiIgcj0iMS4zNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMSIvPjxjaXJjbGUgY3g9IjE5NC4zIiBjeT0iMjU5LjAiIHI9IjEuMzMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSIxNTUyLjIiIGN5PSIzNTAuNiIgcj0iMC42NyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NCIvPjxjaXJjbGUgY3g9IjE1My42IiBjeT0iNDI2LjgiIHI9IjEuMzUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTIiLz48Y2lyY2xlIGN4PSIyODYuNyIgY3k9IjI2OC42IiByPSIxLjQxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcyIi8+PGNpcmNsZSBjeD0iODQ1LjYiIGN5PSIxNjEuNyIgcj0iMS4zOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjEyNC40IiBjeT0iNTAyLjQiIHI9IjAuNjIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDIiLz48Y2lyY2xlIGN4PSIzMjEuOSIgY3k9IjI2OC40IiByPSIxLjA1IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjI5Ii8+PGNpcmNsZSBjeD0iMTYyMC4yIiBjeT0iMTYxLjIiIHI9IjAuNDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjYiLz48Y2lyY2xlIGN4PSIxMjkxLjAiIGN5PSIzNy4zIiByPSIxLjE1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iMjc3LjAiIGN5PSIxOTUuNiIgcj0iMC4zNiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4yMiIvPjxjaXJjbGUgY3g9IjE3MTIuMiIgY3k9IjUzLjMiIHI9IjAuOTkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzEiLz48Y2lyY2xlIGN4PSI2NjIuOCIgY3k9IjI3OS40IiByPSIwLjg5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcxIi8+PGNpcmNsZSBjeD0iMTI1Ni40IiBjeT0iMjM4LjgiIHI9IjEuMjIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTAiLz48Y2lyY2xlIGN4PSIxMzMwLjQiIGN5PSIyMDkuNCIgcj0iMS40NyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40NiIvPjxjaXJjbGUgY3g9IjE3ODguNiIgY3k9IjEzMi43IiByPSIxLjI2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY1Ii8+PGNpcmNsZSBjeD0iODUyLjQiIGN5PSIxNzcuMiIgcj0iMS4wNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42OSIvPjxjaXJjbGUgY3g9IjUwNi43IiBjeT0iNTE2LjEiIHI9IjEuMTQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjQiLz48Y2lyY2xlIGN4PSIxMTMuNiIgY3k9IjI3My43IiByPSIwLjQ0IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjQ0Ii8+PGNpcmNsZSBjeD0iMTEwMS43IiBjeT0iNzMuNyIgcj0iMS4zNyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMyIvPjxjaXJjbGUgY3g9IjYyNy42IiBjeT0iMjg1LjMiIHI9IjAuNTYiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuMjkiLz48Y2lyY2xlIGN4PSI2MTAuNSIgY3k9IjI1My44IiByPSIxLjEyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY1Ii8+PGNpcmNsZSBjeD0iNzg1LjIiIGN5PSIyNjIuNSIgcj0iMC45MyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNyIvPjxjaXJjbGUgY3g9IjEwNzYuMiIgY3k9IjUwMy43IiByPSIxLjM4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM5Ii8+PGNpcmNsZSBjeD0iMzIuMiIgY3k9IjIzNy40IiByPSIwLjU3IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjM4Ii8+PGNpcmNsZSBjeD0iMTE4Ny4wIiBjeT0iNDk5LjAiIHI9IjAuNjkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSIxMDY5LjciIGN5PSIxMzUuNyIgcj0iMS4yOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOSIvPjxjaXJjbGUgY3g9Ijk3NC43IiBjeT0iMzUzLjIiIHI9IjEuMjIiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuOTEiLz48Y2lyY2xlIGN4PSIxODA5LjQiIGN5PSIxNTQuMiIgcj0iMC42MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MCIvPjxjaXJjbGUgY3g9IjE0NC45IiBjeT0iMTkuOCIgcj0iMS4yMCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MiIvPjxjaXJjbGUgY3g9IjI5Ny4zIiBjeT0iNTI3LjMiIHI9IjEuNDMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzciLz48Y2lyY2xlIGN4PSI5MDguNCIgY3k9IjUwLjciIHI9IjAuMzkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzgiLz48Y2lyY2xlIGN4PSI3NzUuNiIgY3k9IjI5Ny42IiByPSIwLjQ2IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjQ4Ii8+PGNpcmNsZSBjeD0iMjIyLjgiIGN5PSI5LjciIHI9IjEuMjAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTYiLz48Y2lyY2xlIGN4PSIyMzguMyIgY3k9IjMxOS40IiByPSIwLjU0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQzIi8+PGNpcmNsZSBjeD0iOTY1LjEiIGN5PSIyNzUuOCIgcj0iMS4yMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjE4MjMuMiIgY3k9IjM1MS45IiByPSIwLjY4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY0Ii8+PGNpcmNsZSBjeD0iMTU4MS42IiBjeT0iMjc2LjkiIHI9IjEuMTIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODAiLz48Y2lyY2xlIGN4PSI5MjIuMSIgY3k9IjIyNC41IiByPSIwLjgyIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjUzIi8+PGNpcmNsZSBjeD0iNDQ0LjEiIGN5PSIyNzAuNyIgcj0iMS40MiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44MCIvPjxjaXJjbGUgY3g9IjE3ODIuOSIgY3k9IjI5OS4zIiByPSIwLjk3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg2Ii8+PGNpcmNsZSBjeD0iOTk5LjIiIGN5PSIxMDYuNCIgcj0iMS4zMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC41MSIvPjxjaXJjbGUgY3g9IjE3OTAuNiIgY3k9IjQ0OS4xIiByPSIwLjcwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgyIi8+PGNpcmNsZSBjeD0iMTY2Ny4xIiBjeT0iNDE5LjIiIHI9IjAuOTIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODQiLz48Y2lyY2xlIGN4PSIxNDE1LjMiIGN5PSI0NDEuOCIgcj0iMC42NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MSIvPjxjaXJjbGUgY3g9IjE0MTYuMSIgY3k9IjMwLjMiIHI9IjAuNDEiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSIxNzM1LjYiIGN5PSIzOC4wIiByPSIxLjM1IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjYzIi8+PGNpcmNsZSBjeD0iMjc3LjIiIGN5PSIyNzAuMiIgcj0iMC41NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41OSIvPjxjaXJjbGUgY3g9IjEwMDIuMCIgY3k9IjU0MC43IiByPSIwLjY4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM4Ii8+PGNpcmNsZSBjeD0iMTUwNC4yIiBjeT0iMzA4LjgiIHI9IjAuNzIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTIiLz48Y2lyY2xlIGN4PSIxNjUwLjgiIGN5PSI1MDYuMiIgcj0iMS4wOSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4zOSIvPjxjaXJjbGUgY3g9IjkzLjYiIGN5PSI0MTguNiIgcj0iMS4xNSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MCIvPjxjaXJjbGUgY3g9IjY4Ni4zIiBjeT0iNDcxLjciIHI9IjEuNDIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjQiLz48Y2lyY2xlIGN4PSI2ODYuMSIgY3k9IjUxLjYiIHI9IjAuNjAiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSIxNjguMSIgY3k9IjU1Mi42IiByPSIxLjE5IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjIzIi8+PGNpcmNsZSBjeD0iODM0LjQiIGN5PSIyNzUuNyIgcj0iMS4zOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40OSIvPjxjaXJjbGUgY3g9IjMxMi41IiBjeT0iMzcyLjYiIHI9IjEuMjIiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjMiLz48Y2lyY2xlIGN4PSIxNzU3LjUiIGN5PSI0NzguNyIgcj0iMS4wMyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9IjYwOC44IiBjeT0iMTM5LjQiIHI9IjAuNTMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjIiLz48Y2lyY2xlIGN4PSIxNTc1LjEiIGN5PSI0MjguNSIgcj0iMS4yMCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NCIvPjxjaXJjbGUgY3g9IjE2NzUuNCIgY3k9IjExNC44IiByPSIwLjg4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ1Ii8+PGNpcmNsZSBjeD0iMTQyMC41IiBjeT0iMy40IiByPSIxLjE1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYwIi8+PGNpcmNsZSBjeD0iMTU3OC4wIiBjeT0iNDQyLjciIHI9IjAuNzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDQiLz48Y2lyY2xlIGN4PSIxODU0LjciIGN5PSIxOTIuMCIgcj0iMC43NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40MSIvPjxjaXJjbGUgY3g9IjEyMDkuMCIgY3k9IjM1MS4xIiByPSIwLjY3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYyIi8+PGNpcmNsZSBjeD0iMTc1OS4zIiBjeT0iMzEzLjMiIHI9IjAuNzciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzIiLz48Y2lyY2xlIGN4PSIxNzE0LjgiIGN5PSI2LjkiIHI9IjEuMzIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTQiLz48Y2lyY2xlIGN4PSI5OC41IiBjeT0iNDgyLjQiIHI9IjEuNDIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjgiLz48Y2lyY2xlIGN4PSIyMy45IiBjeT0iMTI3LjUiIHI9IjAuODkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTAiLz48Y2lyY2xlIGN4PSIxMjg3LjgiIGN5PSIxNi4zIiByPSIwLjU3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU2Ii8+PGNpcmNsZSBjeD0iMTU4NS42IiBjeT0iMTExLjciIHI9IjAuNTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzMiLz48Y2lyY2xlIGN4PSIxMDI3LjciIGN5PSI0OC4xIiByPSIxLjEyIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjM0Ii8+PGNpcmNsZSBjeD0iMTA4NS4zIiBjeT0iNDM0LjYiIHI9IjEuMjgiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuOTEiLz48Y2lyY2xlIGN4PSIxNDc4LjgiIGN5PSI0NDEuNyIgcj0iMC45MyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC4yMyIvPjxjaXJjbGUgY3g9IjE1NTIuNiIgY3k9IjE4LjMiIHI9IjEuMjgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTEiLz48Y2lyY2xlIGN4PSI0NS45IiBjeT0iMzEuMSIgcj0iMC4zOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41OSIvPjxjaXJjbGUgY3g9IjI3OS4xIiBjeT0iNDIxLjkiIHI9IjAuNjAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODIiLz48Y2lyY2xlIGN4PSIxODA1LjMiIGN5PSI0NDkuOSIgcj0iMC40MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMyIvPjxjaXJjbGUgY3g9IjY4Ni42IiBjeT0iNTIxLjgiIHI9IjEuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTgiLz48Y2lyY2xlIGN4PSIxMzkyLjYiIGN5PSI1Mi41IiByPSIwLjc2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUyIi8+PGNpcmNsZSBjeD0iMTYzOC4xIiBjeT0iNDk3LjAiIHI9IjEuMjgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjYiLz48Y2lyY2xlIGN4PSI5NjMuNCIgY3k9IjU2NC43IiByPSIxLjE4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc5Ii8+PGNpcmNsZSBjeD0iMzUzLjUiIGN5PSIxNzcuMiIgcj0iMC43NyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MiIvPjxjaXJjbGUgY3g9IjYxMy4yIiBjeT0iNTA4LjQiIHI9IjEuMDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIxMDc3LjciIGN5PSI0NTQuNyIgcj0iMC44MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMSIvPjxjaXJjbGUgY3g9IjEzMDcuNSIgY3k9IjQwNi43IiByPSIwLjc5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcyIi8+PGNpcmNsZSBjeD0iMTIyNi4yIiBjeT0iNjQuNyIgcj0iMC42OCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42MCIvPjxjaXJjbGUgY3g9IjYxNi43IiBjeT0iMjU1LjMiIHI9IjAuOTQiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjAiLz48Y2lyY2xlIGN4PSI1OTAuNCIgY3k9IjMwNy4wIiByPSIxLjA4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc2Ii8+PGNpcmNsZSBjeD0iNTY2LjkiIGN5PSIzMzcuOCIgcj0iMS4xMSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NyIvPjxjaXJjbGUgY3g9IjIzMC4wIiBjeT0iMzQuNyIgcj0iMC45OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOCIvPjxjaXJjbGUgY3g9IjUwOC45IiBjeT0iOTUuNyIgcj0iMC40MyIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40MiIvPjxjaXJjbGUgY3g9IjEzMC4wIiBjeT0iMjIxLjEiIHI9IjEuMjkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjQiLz48Y2lyY2xlIGN4PSIxNDc0LjgiIGN5PSIxMjguOCIgcj0iMS4zMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NyIvPjxjaXJjbGUgY3g9IjE3Mi44IiBjeT0iMzAyLjkiIHI9IjEuNDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDciLz48Y2lyY2xlIGN4PSI1NTQuMyIgY3k9IjM4OS4yIiByPSIwLjY0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY0Ii8+PGNpcmNsZSBjeD0iMTI5NS41IiBjeT0iMTEyLjMiIHI9IjEuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzkiLz48Y2lyY2xlIGN4PSIxMjk4LjciIGN5PSIxNDYuNyIgcj0iMC45OSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MyIvPjxjaXJjbGUgY3g9IjExMjkuNSIgY3k9IjE3My4zIiByPSIwLjUwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjcxIi8+PGNpcmNsZSBjeD0iMTgxMy4wIiBjeT0iNjQuMCIgcj0iMS4xMSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMyIvPjxjaXJjbGUgY3g9IjE3MjMuNCIgY3k9IjE0NC43IiByPSIxLjQ0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjkyIi8+PGNpcmNsZSBjeD0iNTQyLjgiIGN5PSI0MzcuNyIgcj0iMS4yNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MCIvPjxjaXJjbGUgY3g9IjczMS4yIiBjeT0iNjEuMyIgcj0iMS4wOCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42OSIvPjxjaXJjbGUgY3g9IjYwNS43IiBjeT0iNDU4LjYiIHI9IjAuNDEiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzYiLz48Y2lyY2xlIGN4PSIxODIwLjgiIGN5PSIxMTkuNyIgcj0iMS4xMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42MCIvPjxjaXJjbGUgY3g9IjE0NTIuNCIgY3k9IjY2LjkiIHI9IjAuOTkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzEiLz48Y2lyY2xlIGN4PSIyNjguMiIgY3k9IjIxLjgiIHI9IjAuOTMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIxNDc1LjMiIGN5PSI0NjQuOSIgcj0iMS4yMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC40OCIvPjxjaXJjbGUgY3g9IjE3ODYuMyIgY3k9IjQzMi43IiByPSIwLjUzIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjUyIi8+PGNpcmNsZSBjeD0iNzAuMiIgY3k9IjM1Ny44IiByPSIxLjM5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgzIi8+PGNpcmNsZSBjeD0iNTU3LjMiIGN5PSI5OS42IiByPSIxLjM4IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjMxIi8+PGNpcmNsZSBjeD0iMTc1NS4zIiBjeT0iMzY2LjQiIHI9IjAuNzAiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuODgiLz48Y2lyY2xlIGN4PSIxOTExLjUiIGN5PSIxMC43IiByPSIwLjc1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU0Ii8+PGNpcmNsZSBjeD0iMTAzNC4zIiBjeT0iNDI1LjYiIHI9IjAuOTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzIiLz48Y2lyY2xlIGN4PSI4MDQuNiIgY3k9IjU1MC4zIiByPSIwLjg4IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjc3Ii8+PGNpcmNsZSBjeD0iMTE3NC45IiBjeT0iNTU4LjYiIHI9IjAuNzUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzEiLz48Y2lyY2xlIGN4PSI0MzEuNSIgY3k9IjQ2Ny40IiByPSIxLjIzIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iMzA4LjIiIGN5PSIzMzIuOCIgcj0iMS4zNSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjczMS4xIiBjeT0iMTI1LjYiIHI9IjEuMzAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTkiLz48Y2lyY2xlIGN4PSIxNzEuMSIgY3k9IjI4OS4zIiByPSIxLjM4IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjYwIi8+PGNpcmNsZSBjeD0iOTU0LjMiIGN5PSIyMDMuMyIgcj0iMC44OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NyIvPjxjaXJjbGUgY3g9IjU1Mi42IiBjeT0iNTQ3LjIiIHI9IjAuODMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTUiLz48Y2lyY2xlIGN4PSI5NTMuNyIgY3k9IjQ0Ni4xIiByPSIxLjE3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU1Ii8+PGNpcmNsZSBjeD0iOTc4LjEiIGN5PSI1NjEuMiIgcj0iMS4zOCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NiIvPjxjaXJjbGUgY3g9IjE2NjAuMyIgY3k9IjUxMi41IiByPSIwLjUzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg1Ii8+PGNpcmNsZSBjeD0iMTQ0OS4yIiBjeT0iMjA0LjUiIHI9IjAuNDIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzUiLz48Y2lyY2xlIGN4PSI5MzAuNSIgY3k9IjExOC44IiByPSIwLjc1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjgxIi8+PGNpcmNsZSBjeD0iMTA4Mi44IiBjeT0iOTAuOSIgcj0iMS4yNiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MyIvPjxjaXJjbGUgY3g9IjM4MS4wIiBjeT0iMjk4LjQiIHI9IjAuNjgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzQiLz48Y2lyY2xlIGN4PSIxODQ2LjAiIGN5PSIyNDEuNCIgcj0iMC42MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NiIvPjxjaXJjbGUgY3g9IjIwLjIiIGN5PSIyMC4yIiByPSIwLjU3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ5Ii8+PGNpcmNsZSBjeD0iMTc1Ny45IiBjeT0iMTQ5LjEiIHI9IjAuNzciIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSIyMjYuNCIgY3k9IjM1LjIiIHI9IjAuNjkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTAiLz48Y2lyY2xlIGN4PSIxMTU1LjIiIGN5PSI1MDUuOCIgcj0iMC4zOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zMCIvPjxjaXJjbGUgY3g9IjUuNiIgY3k9IjI2NC42IiByPSIxLjA0IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI1Ii8+PGNpcmNsZSBjeD0iMTEwMS4xIiBjeT0iNTMuNCIgcj0iMS4xNCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MSIvPjxjaXJjbGUgY3g9IjkxMi43IiBjeT0iNDEyLjciIHI9IjAuNTYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjkiLz48Y2lyY2xlIGN4PSIxMzUyLjIiIGN5PSI0NS4zIiByPSIwLjg5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjkxIi8+PGNpcmNsZSBjeD0iMjMyLjUiIGN5PSIzMDQuNyIgcj0iMC42NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MyIvPjxjaXJjbGUgY3g9IjEwMTIuMiIgY3k9IjU2Mi40IiByPSIwLjM2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUzIi8+PGNpcmNsZSBjeD0iMTczOS4wIiBjeT0iNTQuOCIgcj0iMC44NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC40NCIvPjxjaXJjbGUgY3g9IjE4MDYuOCIgY3k9IjIyNi4yIiByPSIxLjA5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY4Ii8+PGNpcmNsZSBjeD0iMzEuOCIgY3k9IjY5LjQiIHI9IjEuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzYiLz48Y2lyY2xlIGN4PSI0MTYuMCIgY3k9Ijc3LjIiIHI9IjEuMjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSI0MDMuMSIgY3k9IjI2Ni45IiByPSIxLjI4IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjc1Ii8+PGNpcmNsZSBjeD0iNzc2LjgiIGN5PSIyMTcuOCIgcj0iMC43NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yMyIvPjxjaXJjbGUgY3g9IjUzNi44IiBjeT0iMTkwLjIiIHI9IjEuMDgiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNjUiLz48Y2lyY2xlIGN4PSIxMjgyLjgiIGN5PSI0NS42IiByPSIwLjk1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc5Ii8+PGNpcmNsZSBjeD0iMTEyNy4yIiBjeT0iMzk1LjUiIHI9IjAuODQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTIiLz48Y2lyY2xlIGN4PSI1OTIuMCIgY3k9IjE3MC42IiByPSIxLjExIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc5Ii8+PGNpcmNsZSBjeD0iNDA0LjEiIGN5PSI3Ni4xIiByPSIxLjI2IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjczIi8+PGNpcmNsZSBjeD0iNzE1LjgiIGN5PSIxOTguMSIgcj0iMS4xMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNyIvPjxjaXJjbGUgY3g9IjE4ODIuNSIgY3k9IjE5LjciIHI9IjAuNjAiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjciLz48Y2lyY2xlIGN4PSI2MDIuMSIgY3k9IjE5Ny40IiByPSIwLjcwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjU5Ii8+PGNpcmNsZSBjeD0iMTU1MC4wIiBjeT0iMTU0LjIiIHI9IjAuNjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjgiLz48Y2lyY2xlIGN4PSI0NTQuMyIgY3k9IjI5Ny4yIiByPSIwLjQ5IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjY1Ii8+PGNpcmNsZSBjeD0iMTAzLjUiIGN5PSIzOTUuOCIgcj0iMS4zMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC43NiIvPjxjaXJjbGUgY3g9IjgzNC43IiBjeT0iNTExLjEiIHI9IjEuMzIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODgiLz48Y2lyY2xlIGN4PSIxMTcwLjMiIGN5PSI0ODAuMiIgcj0iMC45MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yMyIvPjxjaXJjbGUgY3g9IjM0NS44IiBjeT0iMTQzLjciIHI9IjAuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuODYiLz48Y2lyY2xlIGN4PSIxMDgxLjQiIGN5PSI1NjYuOSIgcj0iMC45NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MCIvPjxjaXJjbGUgY3g9IjEzOTYuMSIgY3k9IjIzMy40IiByPSIwLjYwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjkxIi8+PGNpcmNsZSBjeD0iNTU0LjUiIGN5PSI0MC41IiByPSIxLjE5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUyIi8+PGNpcmNsZSBjeD0iNDEyLjUiIGN5PSI1NTYuOCIgcj0iMS4wMiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MSIvPjxjaXJjbGUgY3g9IjI2Ny40IiBjeT0iMjIzLjciIHI9IjAuNDUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTMiLz48Y2lyY2xlIGN4PSI0MDMuOCIgY3k9IjUxMi4zIiByPSIxLjIwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ3Ii8+PGNpcmNsZSBjeD0iMjQ1LjIiIGN5PSI2Ni45IiByPSIwLjk5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM0Ii8+PGNpcmNsZSBjeD0iMTQ3LjAiIGN5PSIyMDYuOCIgcj0iMS4xMCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9IjE0MzQuNCIgY3k9IjQ1Ni43IiByPSIxLjE3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg5Ii8+PGNpcmNsZSBjeD0iMTQwMC43IiBjeT0iNTkuNiIgcj0iMC41NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MiIvPjxjaXJjbGUgY3g9IjE0OTAuOSIgY3k9IjguNCIgcj0iMS40NCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42NyIvPjxjaXJjbGUgY3g9IjE0MjMuMyIgY3k9IjQyMS4wIiByPSIxLjA4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI2Ii8+PGNpcmNsZSBjeD0iNjQ5LjQiIGN5PSI1MTYuNSIgcj0iMC4zOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNiIvPjxjaXJjbGUgY3g9IjEzNjEuNSIgY3k9IjQyOS4wIiByPSIxLjQzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY1Ii8+PGNpcmNsZSBjeD0iMTc4NC4xIiBjeT0iMjguMSIgcj0iMC41NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9Ijc3NS4xIiBjeT0iMTguMCIgcj0iMC45OCIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44NiIvPjxjaXJjbGUgY3g9Ijg4My44IiBjeT0iMjUwLjUiIHI9IjAuMzkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIwLjciIGN5PSIzMTIuMCIgcj0iMS4zMSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42OSIvPjxjaXJjbGUgY3g9IjE1NTIuNyIgY3k9IjkzLjAiIHI9IjAuNDQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzgiLz48Y2lyY2xlIGN4PSIxNDMxLjQiIGN5PSI1NTYuMiIgcj0iMC40NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNyIvPjxjaXJjbGUgY3g9IjE2MTQuNiIgY3k9IjM0Ny4yIiByPSIxLjIwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc2Ii8+PGNpcmNsZSBjeD0iNTMyLjYiIGN5PSI0NDcuOCIgcj0iMS40NCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NiIvPjxjaXJjbGUgY3g9IjExNTYuOCIgY3k9IjEyMC44IiByPSIwLjY3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjY5Ii8+PGNpcmNsZSBjeD0iMTA5OC43IiBjeT0iMzQ1LjIiIHI9IjEuMjYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTAiLz48Y2lyY2xlIGN4PSI0MDMuNSIgY3k9Ijc5LjMiIHI9IjAuNTgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTAiLz48Y2lyY2xlIGN4PSIxMzEyLjgiIGN5PSI0MTguNiIgcj0iMC42OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNyIvPjxjaXJjbGUgY3g9IjQ1OS4zIiBjeT0iODYuMyIgcj0iMS4yMyIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNyIvPjxjaXJjbGUgY3g9IjI3OS41IiBjeT0iMTcxLjQiIHI9IjAuNTUiIGZpbGw9IiNjMmRmZmYiIG9wYWNpdHk9IjAuNTUiLz48Y2lyY2xlIGN4PSIxNjg2LjYiIGN5PSIzNTUuOSIgcj0iMS4zOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NSIvPjxjaXJjbGUgY3g9IjEzMTIuNiIgY3k9IjkxLjQiIHI9IjEuMDYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMzEiLz48Y2lyY2xlIGN4PSIyODEuMCIgY3k9IjI3NS45IiByPSIwLjg1IiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjUzIi8+PGNpcmNsZSBjeD0iMTUxOC43IiBjeT0iNTEyLjYiIHI9IjEuMjQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzEiLz48Y2lyY2xlIGN4PSIxNjAyLjYiIGN5PSI4NS4zIiByPSIxLjAxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQzIi8+PGNpcmNsZSBjeD0iNjE0LjAiIGN5PSIzNzMuMyIgcj0iMC44NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41NyIvPjxjaXJjbGUgY3g9IjE2OTAuMiIgY3k9IjMwOC43IiByPSIxLjM5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ3Ii8+PGNpcmNsZSBjeD0iMTE2Ni4yIiBjeT0iMzY3LjEiIHI9IjAuNDMiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTIiLz48Y2lyY2xlIGN4PSI3MzEuMCIgY3k9IjIxNy4zIiByPSIwLjQwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjMxIi8+PGNpcmNsZSBjeD0iNjM3LjIiIGN5PSIzNjYuMSIgcj0iMC40NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC44NCIvPjxjaXJjbGUgY3g9IjE0NzYuNCIgY3k9IjI0Ny4xIiByPSIxLjE3IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc1Ii8+PGNpcmNsZSBjeD0iNjg2LjUiIGN5PSI1NTYuNiIgcj0iMC43OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zNCIvPjxjaXJjbGUgY3g9IjEwODkuMyIgY3k9IjMyOS45IiByPSIwLjM5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUxIi8+PGNpcmNsZSBjeD0iMTYxMC40IiBjeT0iMTIyLjIiIHI9IjAuNTIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNzAiLz48Y2lyY2xlIGN4PSIxODM4LjYiIGN5PSI0MjAuNyIgcj0iMC44MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42OSIvPjxjaXJjbGUgY3g9IjE2NjUuNCIgY3k9IjI1NC4wIiByPSIwLjYzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc1Ii8+PGNpcmNsZSBjeD0iMTgxOS41IiBjeT0iMTMzLjgiIHI9IjAuODUiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNTEiLz48Y2lyY2xlIGN4PSIxMDMwLjQiIGN5PSIxMDIuNSIgcj0iMC43MSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4zOSIvPjxjaXJjbGUgY3g9Ijk1OC4xIiBjeT0iMTUxLjEiIHI9IjAuNDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuMjYiLz48Y2lyY2xlIGN4PSI5ODMuMiIgY3k9IjE0MC41IiByPSIwLjUxIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iNzk0LjQiIGN5PSIxNjYuOCIgcj0iMS4wMiIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC44OCIvPjxjaXJjbGUgY3g9IjExODYuMSIgY3k9IjU1My41IiByPSIxLjEwIiBmaWxsPSIjYzJkZmZmIiBvcGFjaXR5PSIwLjkxIi8+PGNpcmNsZSBjeD0iNzI1LjEiIGN5PSIyNjYuMyIgcj0iMC43NiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43MSIvPjxjaXJjbGUgY3g9IjExODUuMCIgY3k9Ijg4LjUiIHI9IjAuMzkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDYiLz48Y2lyY2xlIGN4PSIyNTMuMSIgY3k9IjgzLjYiIHI9IjAuNjIiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDEiLz48Y2lyY2xlIGN4PSIxNjUzLjUiIGN5PSIxNjkuMyIgcj0iMC42NSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42MCIvPjxjaXJjbGUgY3g9IjExNzAuNiIgY3k9IjE4OC4yIiByPSIwLjQ1IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjc1Ii8+PGNpcmNsZSBjeD0iMTYzOC4wIiBjeT0iNDk3LjUiIHI9IjEuMDkiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTAiLz48Y2lyY2xlIGN4PSIxNjE1LjUiIGN5PSI1MDAuNSIgcj0iMC40MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC41MSIvPjxjaXJjbGUgY3g9IjExNTIuMSIgY3k9IjM5MC4yIiByPSIxLjMwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjUxIi8+PGNpcmNsZSBjeD0iMTU1MS43IiBjeT0iNDY1LjkiIHI9IjEuMjQiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNjciLz48Y2lyY2xlIGN4PSIxODI1LjMiIGN5PSIyNy42IiByPSIwLjU4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjQ0Ii8+PGNpcmNsZSBjeD0iNjYuNyIgY3k9IjI0NC44IiByPSIxLjQwIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjg3Ii8+PGNpcmNsZSBjeD0iOTk0LjAiIGN5PSIxNjkuOSIgcj0iMC45MCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43NSIvPjxjaXJjbGUgY3g9IjE2NDEuNyIgY3k9IjExMy40IiByPSIwLjkzIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjI0Ii8+PGNpcmNsZSBjeD0iNjA3LjEiIGN5PSIyODEuMCIgcj0iMS4zNiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC45MCIvPjxjaXJjbGUgY3g9IjE1MDAuNCIgY3k9IjM4MS42IiByPSIwLjYyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjkwIi8+PGNpcmNsZSBjeD0iOTE0LjQiIGN5PSIzODYuMSIgcj0iMS4zMSIgZmlsbD0iI2MyZGZmZiIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9IjEwOTUuMCIgY3k9IjQ4MC40IiByPSIwLjY5IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjM5Ii8+PGNpcmNsZSBjeD0iNzE4LjEiIGN5PSIyMDAuNyIgcj0iMS4wNiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNiIvPjxjaXJjbGUgY3g9IjQxMS45IiBjeT0iMzE1LjkiIHI9IjEuMzgiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuOTEiLz48Y2lyY2xlIGN4PSIxNTk0LjEiIGN5PSIxNjIuOSIgcj0iMC43OCIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9Ijk5NS43IiBjeT0iMTY4LjMiIHI9IjAuMzYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDgiLz48Y2lyY2xlIGN4PSIxMzcyLjUiIGN5PSIxNDMuNyIgcj0iMS4wOSIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC43OCIvPjxjaXJjbGUgY3g9IjE4MTAuNiIgY3k9IjQ3NS45IiByPSIwLjUyIiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjYwIi8+PGNpcmNsZSBjeD0iMTc4My42IiBjeT0iNC45IiByPSIwLjc4IiBmaWxsPSIjZTJlOGVkIiBvcGFjaXR5PSIwLjczIi8+PGNpcmNsZSBjeD0iNjYwLjgiIGN5PSI0MTYuMCIgcj0iMC43MiIgZmlsbD0iI2UyZThlZCIgb3BhY2l0eT0iMC42NCIvPjxjaXJjbGUgY3g9IjcyNS4zIiBjeT0iMzkwLjQiIHI9IjEuNDYiIGZpbGw9IiNlMmU4ZWQiIG9wYWNpdHk9IjAuNDgiLz48ZWxsaXBzZSBjeD0iMTEwMCIgY3k9IjQ1NyIgcng9IjQ0MCIgcnk9IjI1MCIgZmlsbD0idXJsKCNzdW4pIi8+PHBhdGggZD0iTS04MCA2MjYgUTkxMCAyOTcgMjAwMCA1ODEgTDIwMDAgMTEyMCBILTgwWiIgZmlsbD0idXJsKCNwbGFuZXQpIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3BsYW5ldENsaXApIj48cGF0aCBkPSJNMTgxNSA1MDIgcTk5IC0xMiAyMjEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjUiIG9wYWNpdHk9IjAuMDYwIi8+PHBhdGggZD0iTTE1MDYgMTEzNCBxMTIwIC0xMiAyNjcgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjgiIG9wYWNpdHk9IjAuMDM0Ii8+PHBhdGggZD0iTTQ4NyA1NTEgcTU4IC0xMiAxMzAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjQiIG9wYWNpdHk9IjAuMDE2Ii8+PHBhdGggZD0iTTE2ODMgNTg3IHExNyAtMTIgMzggLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjAiIG9wYWNpdHk9IjAuMDQ4Ii8+PHBhdGggZD0iTTgzNSA4MzMgcTExOCAtMTIgMjYyIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy44IiBvcGFjaXR5PSIwLjAyNCIvPjxwYXRoIGQ9Ik0xODgyIDc4OSBxNjUgLTEyIDE0NSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuMCIgb3BhY2l0eT0iMC4wMzciLz48cGF0aCBkPSJNMTM1MCA4MzEgcTc1IC0xMiAxNjYgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjkiIG9wYWNpdHk9IjAuMDQ0Ii8+PHBhdGggZD0iTTExMTEgMTAxNiBxNzIgLTEyIDE2MCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuMCIgb3BhY2l0eT0iMC4wMzMiLz48cGF0aCBkPSJNMTA4MyA2NzAgcTYyIC0xMiAxMzkgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjMiIG9wYWNpdHk9IjAuMDI1Ii8+PHBhdGggZD0iTTk0NyA3NjAgcTQ4IC0xMiAxMDggLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjAiIG9wYWNpdHk9IjAuMDQyIi8+PHBhdGggZD0iTTE3MjIgMTA2MSBxOTAgLTEyIDIwMSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNiIgb3BhY2l0eT0iMC4wMjQiLz48cGF0aCBkPSJNMjE4IDk0MSBxMTIxIC0xMiAyNzAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjUiIG9wYWNpdHk9IjAuMDUxIi8+PHBhdGggZD0iTTE0NDkgNTU1IHE5NSAtMTIgMjEyIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy41IiBvcGFjaXR5PSIwLjA1NiIvPjxwYXRoIGQ9Ik0yMzUgNzA4IHExMTggLTEyIDI2MiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuOCIgb3BhY2l0eT0iMC4wMTkiLz48cGF0aCBkPSJNNjYyIDc2NyBxOTkgLTEyIDIyMCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMyIgb3BhY2l0eT0iMC4wMzgiLz48cGF0aCBkPSJNNzEyIDk0MSBxMTE4IC0xMiAyNjEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuMDMwIi8+PHBhdGggZD0iTTEzMjIgOTcyIHExNiAtMTIgMzUgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjMiIG9wYWNpdHk9IjAuMDUxIi8+PHBhdGggZD0iTTEwNyA2NzYgcTQ4IC0xMiAxMDcgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjQiIG9wYWNpdHk9IjAuMDQ2Ii8+PHBhdGggZD0iTTExMTUgNTM1IHEzNSAtMTIgNzkgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjAiIG9wYWNpdHk9IjAuMDE1Ii8+PHBhdGggZD0iTTE4ODYgMTA2MSBxMTUgLTEyIDMyIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNS4wIiBvcGFjaXR5PSIwLjAzNCIvPjxwYXRoIGQ9Ik0xNzQ4IDczNCBxMjUgLTEyIDU1IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4xIiBvcGFjaXR5PSIwLjA0MCIvPjxwYXRoIGQ9Ik01OTEgNTM3IHE1MSAtMTIgMTE0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4zIiBvcGFjaXR5PSIwLjAzMiIvPjxwYXRoIGQ9Ik05MDIgOTA0IHExMTQgLTEyIDI1MyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNyIgb3BhY2l0eT0iMC4wNDkiLz48cGF0aCBkPSJNNTY0IDEwNzAgcTQyIC0xMiA5MiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuMyIgb3BhY2l0eT0iMC4wMzUiLz48cGF0aCBkPSJNMTkzOSAxMDI4IHE3NyAtMTIgMTcyIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi4yIiBvcGFjaXR5PSIwLjAyMSIvPjxwYXRoIGQ9Ik0zNTEgNzAyIHE0NSAtMTIgMTAwIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS4zIiBvcGFjaXR5PSIwLjAxOSIvPjxwYXRoIGQ9Ik0xMDU4IDU1NSBxMTUgLTEyIDMzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy45IiBvcGFjaXR5PSIwLjAzMSIvPjxwYXRoIGQ9Ik0zNTYgNzg5IHE4OSAtMTIgMTk3IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjA0MyIvPjxwYXRoIGQ9Ik04NyAxMTMyIHE2NCAtMTIgMTQzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4zIiBvcGFjaXR5PSIwLjAyNiIvPjxwYXRoIGQ9Ik0xNTY1IDkyMiBxNTIgLTEyIDExNiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNSIgb3BhY2l0eT0iMC4wNTciLz48cGF0aCBkPSJNODQzIDk5NyBxNjUgLTEyIDE0MyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuNiIgb3BhY2l0eT0iMC4wMjgiLz48cGF0aCBkPSJNMTUwNyA2NDQgcTkwIC0xMiAyMDEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjkiIG9wYWNpdHk9IjAuMDYwIi8+PHBhdGggZD0iTTE2NzkgNTQ0IHE5NiAtMTIgMjE0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC41IiBvcGFjaXR5PSIwLjA0NyIvPjxwYXRoIGQ9Ik0xNzEwIDcwMyBxMTIwIC0xMiAyNjYgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjMiIG9wYWNpdHk9IjAuMDM3Ii8+PHBhdGggZD0iTTE3NjYgMTA1OCBxMTEwIC0xMiAyNDUgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjciIG9wYWNpdHk9IjAuMDQzIi8+PHBhdGggZD0iTTE5NDMgODU0IHE3OCAtMTIgMTczIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS43IiBvcGFjaXR5PSIwLjA0OCIvPjxwYXRoIGQ9Ik0xMTk5IDEwMDIgcTU4IC0xMiAxMjggLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjMiIG9wYWNpdHk9IjAuMDE3Ii8+PHBhdGggZD0iTS0xMiAxMDc1IHExMjAgLTEyIDI2NiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNiIgb3BhY2l0eT0iMC4wMzAiLz48cGF0aCBkPSJNMTUwNyAxMDYzIHEzNSAtMTIgNzkgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjQiIG9wYWNpdHk9IjAuMDI2Ii8+PHBhdGggZD0iTTc3OCAxMDI5IHExMTIgLTEyIDI0OSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMSIgb3BhY2l0eT0iMC4wMzEiLz48cGF0aCBkPSJNMjczIDcyNyBxMTcgLTEyIDM3IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNS4wIiBvcGFjaXR5PSIwLjAyMSIvPjxwYXRoIGQ9Ik00MzYgNTI0IHEzMCAtMTIgNjcgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjAiIG9wYWNpdHk9IjAuMDQ5Ii8+PHBhdGggZD0iTTExMTEgOTg2IHE1NSAtMTIgMTIzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC42IiBvcGFjaXR5PSIwLjAxNiIvPjxwYXRoIGQ9Ik0yMjUgODU3IHExMTkgLTEyIDI2NCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuNyIgb3BhY2l0eT0iMC4wNTAiLz48cGF0aCBkPSJNMTg5NyA2ODAgcTc3IC0xMiAxNzEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjIiIG9wYWNpdHk9IjAuMDU1Ii8+PHBhdGggZD0iTTYwNiA3NTMgcTMwIC0xMiA2NiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC4wMzMiLz48cGF0aCBkPSJNMTA4OCAxMDc2IHEzNyAtMTIgODMgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjciIG9wYWNpdHk9IjAuMDM3Ii8+PHBhdGggZD0iTTMwMCA3MjkgcTEwNiAtMTIgMjM2IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi43IiBvcGFjaXR5PSIwLjA2MCIvPjxwYXRoIGQ9Ik03MzcgNTQzIHExMTIgLTEyIDI0OSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuOSIgb3BhY2l0eT0iMC4wMzUiLz48cGF0aCBkPSJNMTQwMCAxMDk1IHE5NiAtMTIgMjE0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjAyMCIvPjxwYXRoIGQ9Ik0zNjggNjE1IHEzNiAtMTIgODAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjkiIG9wYWNpdHk9IjAuMDU3Ii8+PHBhdGggZD0iTTE1NCA3MTkgcTg3IC0xMiAxOTQgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjAiIG9wYWNpdHk9IjAuMDI4Ii8+PHBhdGggZD0iTTUyMiA2MzcgcTgwIC0xMiAxNzggLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjYiIG9wYWNpdHk9IjAuMDU1Ii8+PHBhdGggZD0iTTcxMiA4MjUgcTEwOSAtMTIgMjQzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy41IiBvcGFjaXR5PSIwLjA0MSIvPjxwYXRoIGQ9Ik0tMzIgMTA0MyBxNDUgLTEyIDEwMCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuMCIgb3BhY2l0eT0iMC4wMjAiLz48cGF0aCBkPSJNMTQ0NiA5ODUgcTIyIC0xMiA1MCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuNCIgb3BhY2l0eT0iMC4wNDkiLz48cGF0aCBkPSJNMTgyOCA4MjEgcTExOSAtMTIgMjY0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4zIiBvcGFjaXR5PSIwLjA1NyIvPjxwYXRoIGQ9Ik0xMjA0IDg3MSBxOTAgLTEyIDIwMSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuOSIgb3BhY2l0eT0iMC4wMjIiLz48cGF0aCBkPSJNMTE3MyA5ODYgcTE5IC0xMiA0MyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNyIgb3BhY2l0eT0iMC4wNTgiLz48cGF0aCBkPSJNMTMzOSAxMDI2IHEyMyAtMTIgNTIgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjkiIG9wYWNpdHk9IjAuMDUyIi8+PHBhdGggZD0iTTc1OSA1NTMgcTg4IC0xMiAxOTUgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjUiIG9wYWNpdHk9IjAuMDU3Ii8+PHBhdGggZD0iTTEwNyAxMTAxIHEyNCAtMTIgNTQgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjkiIG9wYWNpdHk9IjAuMDI2Ii8+PHBhdGggZD0iTTExNTYgNzgwIHE2OCAtMTIgMTUxIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4zIiBvcGFjaXR5PSIwLjA0NyIvPjxwYXRoIGQ9Ik05OTkgNTQ1IHExMDkgLTEyIDI0MiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuOCIgb3BhY2l0eT0iMC4wNTkiLz48cGF0aCBkPSJNMTY1OSA1ODUgcTgxIC0xMiAxODAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjMiIG9wYWNpdHk9IjAuMDE2Ii8+PHBhdGggZD0iTTg0NCA1OTIgcTIyIC0xMiA1MCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuNCIgb3BhY2l0eT0iMC4wMTciLz48cGF0aCBkPSJNLTI0IDExMTQgcTgxIC0xMiAxODAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjEiIG9wYWNpdHk9IjAuMDUyIi8+PHBhdGggZD0iTTE0MTYgOTgwIHEyMyAtMTIgNTEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjgiIG9wYWNpdHk9IjAuMDU4Ii8+PHBhdGggZD0iTTE0MDIgMTA0NCBxMTYgLTEyIDM2IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS43IiBvcGFjaXR5PSIwLjA0MCIvPjxwYXRoIGQ9Ik02OTggNjU0IHExMDkgLTEyIDI0MyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuMyIgb3BhY2l0eT0iMC4wMjkiLz48cGF0aCBkPSJNMTkyMSA3MTQgcTQwIC0xMiA4OSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuOCIgb3BhY2l0eT0iMC4wMjgiLz48cGF0aCBkPSJNODgxIDEwMjAgcTc4IC0xMiAxNzQgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjYiIG9wYWNpdHk9IjAuMDU4Ii8+PHBhdGggZD0iTTE5NjkgNTkzIHE4OSAtMTIgMTk3IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4yIiBvcGFjaXR5PSIwLjA0NSIvPjxwYXRoIGQ9Ik0xNjg4IDc3OCBxMTkgLTEyIDQxIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC42IiBvcGFjaXR5PSIwLjA1MyIvPjxwYXRoIGQ9Ik0xMDA4IDc1MyBxMTYgLTEyIDM1IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC42IiBvcGFjaXR5PSIwLjAyMCIvPjxwYXRoIGQ9Ik01OTMgMTA5OCBxMjggLTEyIDYyIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4xIiBvcGFjaXR5PSIwLjA1MSIvPjxwYXRoIGQ9Ik0xNDc2IDg3MiBxMzIgLTEyIDcwIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy45IiBvcGFjaXR5PSIwLjAyNCIvPjxwYXRoIGQ9Ik0tODQgNjEyIHE2MCAtMTIgMTMzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC44IiBvcGFjaXR5PSIwLjA0MiIvPjxwYXRoIGQ9Ik0xODM1IDEwOTYgcTY1IC0xMiAxNDUgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjciIG9wYWNpdHk9IjAuMDI5Ii8+PHBhdGggZD0iTTE2NyA3NTMgcTExNCAtMTIgMjU0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjAxNyIvPjxwYXRoIGQ9Ik00NDYgMTA1MiBxMTEyIC0xMiAyNDkgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjQiIG9wYWNpdHk9IjAuMDU3Ii8+PHBhdGggZD0iTTE1OTUgMTA1MiBxNDEgLTEyIDkxIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4wIiBvcGFjaXR5PSIwLjA0NiIvPjxwYXRoIGQ9Ik0xNTU0IDkzMiBxNjEgLTEyIDEzNiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMSIgb3BhY2l0eT0iMC4wNDYiLz48cGF0aCBkPSJNMTA4MSA5MjMgcTU0IC0xMiAxMjAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjciIG9wYWNpdHk9IjAuMDI2Ii8+PHBhdGggZD0iTTE4MTUgNzAzIHExOCAtMTIgNDAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjUiIG9wYWNpdHk9IjAuMDUwIi8+PHBhdGggZD0iTTEwODEgOTgyIHE2MCAtMTIgMTM0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjA0MCIvPjxwYXRoIGQ9Ik0tNzcgOTMxIHE1MCAtMTIgMTExIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4yIiBvcGFjaXR5PSIwLjAyMiIvPjxwYXRoIGQ9Ik04ODAgNTkzIHE1MyAtMTIgMTE4IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi43IiBvcGFjaXR5PSIwLjAzMSIvPjxwYXRoIGQ9Ik01MTYgNjgzIHEyMyAtMTIgNTIgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjYiIG9wYWNpdHk9IjAuMDU3Ii8+PHBhdGggZD0iTTE2NjMgNjMzIHExMDEgLTEyIDIyNSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMSIgb3BhY2l0eT0iMC4wMjciLz48cGF0aCBkPSJNLTcxIDk1MyBxMzAgLTEyIDY4IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS4wIiBvcGFjaXR5PSIwLjAyMyIvPjxwYXRoIGQ9Ik0xNDA5IDgzMCBxMTA0IC0xMiAyMzAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjIiIG9wYWNpdHk9IjAuMDM5Ii8+PHBhdGggZD0iTTEwMDEgMTA1MSBxMTA0IC0xMiAyMzEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjYiIG9wYWNpdHk9IjAuMDM0Ii8+PHBhdGggZD0iTTc4NCA1OTggcTI5IC0xMiA2NCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuNSIgb3BhY2l0eT0iMC4wNTAiLz48cGF0aCBkPSJNMTkxOSA1MjIgcTE4IC0xMiA0MSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuMyIgb3BhY2l0eT0iMC4wNTQiLz48cGF0aCBkPSJNMjcxIDc2MSBxODEgLTEyIDE4MCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuMSIgb3BhY2l0eT0iMC4wNTgiLz48cGF0aCBkPSJNNzczIDEwMjEgcTM2IC0xMiA4MCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuNSIgb3BhY2l0eT0iMC4wMTkiLz48cGF0aCBkPSJNNTAyIDY3MCBxMTA0IC0xMiAyMzIgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjIiIG9wYWNpdHk9IjAuMDI1Ii8+PHBhdGggZD0iTTk2MSA5NjEgcTEwNiAtMTIgMjM1IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC42IiBvcGFjaXR5PSIwLjA1NyIvPjxwYXRoIGQ9Ik0zMTEgNzg4IHE4NCAtMTIgMTg3IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy41IiBvcGFjaXR5PSIwLjA0MSIvPjxwYXRoIGQ9Ik0zNTEgOTA5IHE5NCAtMTIgMjA5IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4wIiBvcGFjaXR5PSIwLjA0NyIvPjxwYXRoIGQ9Ik0xNjA2IDg1MyBxMTEyIC0xMiAyNDkgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjQiIG9wYWNpdHk9IjAuMDU1Ii8+PHBhdGggZD0iTTE5MjggMTEzNiBxMjYgLTEyIDU4IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi4wIiBvcGFjaXR5PSIwLjAyMiIvPjxwYXRoIGQ9Ik0xMDc0IDUzMiBxMzMgLTEyIDc0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi43IiBvcGFjaXR5PSIwLjA0NiIvPjxwYXRoIGQ9Ik0xODgwIDEwMTMgcTQxIC0xMiA5MCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNCIgb3BhY2l0eT0iMC4wNDkiLz48cGF0aCBkPSJNMTI1MCA1OTMgcTc0IC0xMiAxNjQgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuMDQxIi8+PHBhdGggZD0iTTgyIDk3MiBxNDAgLTEyIDg4IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC42IiBvcGFjaXR5PSIwLjAyMSIvPjxwYXRoIGQ9Ik0xODAxIDYyNyBxNTcgLTEyIDEyNiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuMCIgb3BhY2l0eT0iMC4wNTMiLz48cGF0aCBkPSJNMTE3MCA5NzkgcTYyIC0xMiAxMzggLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjciIG9wYWNpdHk9IjAuMDIyIi8+PHBhdGggZD0iTTE4NzIgODUxIHE1MCAtMTIgMTExIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi41IiBvcGFjaXR5PSIwLjAyMSIvPjxwYXRoIGQ9Ik0xNDkzIDExMjMgcTExMiAtMTIgMjQ5IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi4zIiBvcGFjaXR5PSIwLjA1MCIvPjxwYXRoIGQ9Ik0xOTQ2IDcxNSBxMTA4IC0xMiAyMzkgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjAiIG9wYWNpdHk9IjAuMDM4Ii8+PHBhdGggZD0iTTE1MTggNzQ1IHExMTEgLTEyIDI0NyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMyIgb3BhY2l0eT0iMC4wMTUiLz48cGF0aCBkPSJNMTkwOSA4NDUgcTExNyAtMTIgMjU5IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy41IiBvcGFjaXR5PSIwLjAzMyIvPjxwYXRoIGQ9Ik02MjUgOTIwIHExNCAtMTIgMzEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjAiIG9wYWNpdHk9IjAuMDM4Ii8+PHBhdGggZD0iTTQzMiA1MDYgcTU5IC0xMiAxMzEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjgiIG9wYWNpdHk9IjAuMDQxIi8+PHBhdGggZD0iTTU0OSAxMDg5IHE2NCAtMTIgMTQzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi42IiBvcGFjaXR5PSIwLjA1NyIvPjxwYXRoIGQ9Ik0yMjggODk4IHExMTggLTEyIDI2MSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNyIgb3BhY2l0eT0iMC4wMzAiLz48cGF0aCBkPSJNOTcxIDg2NSBxNjQgLTEyIDE0MyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuOCIgb3BhY2l0eT0iMC4wMjgiLz48cGF0aCBkPSJNMTY4NyAxMTI4IHE3MCAtMTIgMTU2IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi45IiBvcGFjaXR5PSIwLjAzMiIvPjxwYXRoIGQ9Ik00OTAgNjcxIHExNiAtMTIgMzYgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjUiIG9wYWNpdHk9IjAuMDUzIi8+PHBhdGggZD0iTTUyMiA5NTAgcTE3IC0xMiAzNyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjQuNSIgb3BhY2l0eT0iMC4wMzIiLz48cGF0aCBkPSJNMTMyNiAxMDcxIHExOCAtMTIgNDAgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSI0LjEiIG9wYWNpdHk9IjAuMDU0Ii8+PHBhdGggZD0iTTEzMjUgOTM0IHE0NiAtMTIgMTAzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy43IiBvcGFjaXR5PSIwLjA1OCIvPjxwYXRoIGQ9Ik00MzMgODk2IHE0NSAtMTIgMTAwIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4yIiBvcGFjaXR5PSIwLjAxNSIvPjxwYXRoIGQ9Ik0zNTkgNjU4IHE3MCAtMTIgMTU3IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy41IiBvcGFjaXR5PSIwLjA1MCIvPjxwYXRoIGQ9Ik0xMDE0IDkzMCBxODYgLTEyIDE5MSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC4wNTMiLz48cGF0aCBkPSJNNDQ1IDg5MyBxODcgLTEyIDE5NCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuOSIgb3BhY2l0eT0iMC4wNTIiLz48cGF0aCBkPSJNMTA5MSA4NzYgcTExNSAtMTIgMjU1IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy43IiBvcGFjaXR5PSIwLjA0OSIvPjxwYXRoIGQ9Ik00NzEgNjkzIHE3NSAtMTIgMTY2IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS4wIiBvcGFjaXR5PSIwLjAzNCIvPjxwYXRoIGQ9Ik0yMzEgODUwIHExOSAtMTIgNDEgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjAiIG9wYWNpdHk9IjAuMDQwIi8+PHBhdGggZD0iTTE0OTMgMTA0NSBxNTAgLTEyIDExMSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNyIgb3BhY2l0eT0iMC4wMzMiLz48cGF0aCBkPSJNNTI5IDYzOCBxNDkgLTEyIDExMCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMyIgb3BhY2l0eT0iMC4wMzgiLz48cGF0aCBkPSJNMTEyNiAxMTAwIHE5OSAtMTIgMjIwIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi4xIiBvcGFjaXR5PSIwLjAyMSIvPjxwYXRoIGQ9Ik0xNTUyIDU5OCBxODggLTEyIDE5NiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuMSIgb3BhY2l0eT0iMC4wNDkiLz48cGF0aCBkPSJNLTYgODY5IHE1NSAtMTIgMTIzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi4wIiBvcGFjaXR5PSIwLjA1MiIvPjxwYXRoIGQ9Ik0xOTIzIDEwMzMgcTc1IC0xMiAxNjcgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIzLjgiIG9wYWNpdHk9IjAuMDM3Ii8+PHBhdGggZD0iTTEyMTUgNTQ4IHE2OCAtMTIgMTUwIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS43IiBvcGFjaXR5PSIwLjA0MSIvPjxwYXRoIGQ9Ik0zMTQgNjM3IHE1MyAtMTIgMTE4IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4zIiBvcGFjaXR5PSIwLjA0NCIvPjxwYXRoIGQ9Ik0xNzM3IDk3NSBxMjUgLTEyIDU1IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4wIiBvcGFjaXR5PSIwLjA1MCIvPjxwYXRoIGQ9Ik0yODcgNjIwIHE5MSAtMTIgMjAxIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS43IiBvcGFjaXR5PSIwLjAzOSIvPjxwYXRoIGQ9Ik0xNTQ3IDExMTUgcTExNCAtMTIgMjU0IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4zIiBvcGFjaXR5PSIwLjAzOCIvPjxwYXRoIGQ9Ik0zOTAgNjQ5IHExMDMgLTEyIDIyOSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuOCIgb3BhY2l0eT0iMC4wNTEiLz48cGF0aCBkPSJNMTAwMSAxMDk0IHExMjEgLTEyIDI2OSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjIuMCIgb3BhY2l0eT0iMC4wNDQiLz48cGF0aCBkPSJNMTc3MSAxMDQ4IHE1MSAtMTIgMTEzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy4zIiBvcGFjaXR5PSIwLjAyMSIvPjxwYXRoIGQ9Ik0xNzUyIDY2NCBxMTAyIC0xMiAyMjcgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIyLjkiIG9wYWNpdHk9IjAuMDQ1Ii8+PHBhdGggZD0iTS0zIDY3MyBxMzYgLTEyIDgxIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMi41IiBvcGFjaXR5PSIwLjA1NiIvPjxwYXRoIGQ9Ik04MjQgNTQ2IHEyMCAtMTIgNDUgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjkiIG9wYWNpdHk9IjAuMDE2Ii8+PHBhdGggZD0iTTE1MjEgNzQ0IHExMDMgLTEyIDIyOSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNCIgb3BhY2l0eT0iMC4wMTkiLz48cGF0aCBkPSJNMTcwMiA1MTMgcTY1IC0xMiAxNDUgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjkiIG9wYWNpdHk9IjAuMDQwIi8+PHBhdGggZD0iTTE5MDggNjY2IHE3MiAtMTIgMTYwIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS45IiBvcGFjaXR5PSIwLjAzNiIvPjxwYXRoIGQ9Ik0xNDcyIDEwMzUgcTI0IC0xMiA1MyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC4wNDgiLz48cGF0aCBkPSJNLTYxIDEwOTYgcTExNSAtMTIgMjU1IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy40IiBvcGFjaXR5PSIwLjA0NSIvPjxwYXRoIGQ9Ik0yNCAxMDQ3IHEyMSAtMTIgNDYgLTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjdjMSIgc3Ryb2tlLXdpZHRoPSIxLjEiIG9wYWNpdHk9IjAuMDI2Ii8+PHBhdGggZD0iTTc2IDk4OCBxMjggLTEyIDYyIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMS43IiBvcGFjaXR5PSIwLjA0OCIvPjxwYXRoIGQ9Ik0xMzUyIDc0NCBxNDIgLTEyIDkzIC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iNC4yIiBvcGFjaXR5PSIwLjAyNyIvPjxwYXRoIGQ9Ik0xMjAzIDcyNyBxOTMgLTEyIDIwNiAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuMSIgb3BhY2l0eT0iMC4wMzUiLz48cGF0aCBkPSJNMTY2OSA5NDggcTEwMiAtMTIgMjI3IC01IiBmaWxsPSJub25lIiBzdHJva2U9IiM5ZmI3YzEiIHN0cm9rZS13aWR0aD0iMy44IiBvcGFjaXR5PSIwLjA0MSIvPjxwYXRoIGQ9Ik0xNjQgNjA5IHExMTEgLTEyIDI0NyAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjEuNyIgb3BhY2l0eT0iMC4wNTQiLz48cGF0aCBkPSJNNTc4IDY3OCBxNjMgLTEyIDE0MSAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOWZiN2MxIiBzdHJva2Utd2lkdGg9IjMuNCIgb3BhY2l0eT0iMC4wNDYiLz48L2c+PHBhdGggZD0iTS04MCA2MjYgUTkxMCAyOTcgMjAwMCA1ODEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzliYzdkZCIgc3Ryb2tlLXdpZHRoPSI1IiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik0tODAgNjI5IFE5MTAgMzAwIDIwMDAgNTg0IiBmaWxsPSJub25lIiBzdHJva2U9IiNkMWU1ZWQiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iLjY1Ii8+PHBvbHlnb24gcG9pbnRzPSIxMjY5LjQsNTI4LjggMTA0OC42LDYzNS42IDEwMzkuMCw1ODguNCAxMjc5LjAsNDcyLjMiIGZpbGw9IiM0NjUxNWQiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEwNDguNiw2MzUuNiAxNzExLjEsODQzLjQgMTcxMS4xLDc5MS41IDEwMzkuMCw1ODguNCIgZmlsbD0iIzU2NjM2ZSIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI3OS4wLDQ3Mi4zIDE3MTIuOSw3OTAuNSAxNzExLjEsNzkxLjUgMTAzOS4wLDU4OC40IiBmaWxsPSIjYTliM2JiIiBzdHJva2U9IiNkM2RjZTIiIHN0cm9rZS13aWR0aD0iMS4xIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBhdGggZD0iTTEyOTYuMyA0ODQuNyBMMTA2NS45IDU5Ni4yIiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTMxMy43IDQ5Ny40IEwxMDkyLjggNjA0LjMiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMzMxLjAgNTEwLjIgTDExMTkuNyA2MTIuNCIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEzNDguNCA1MjIuOSBMMTE0Ni42IDYyMC42IiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTM2NS44IDUzNS42IEwxMTczLjQgNjI4LjciIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMzgzLjEgNTQ4LjMgTDEyMDAuMyA2MzYuOCIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE0MDAuNSA1NjEuMSBMMTIyNy4yIDY0NC45IiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTQxNy44IDU3My44IEwxMjU0LjEgNjUzLjAiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNDM1LjIgNTg2LjUgTDEyODEuMCA2NjEuMiIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE0NTIuNiA1OTkuMyBMMTMwNy44IDY2OS4zIiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTQ2OS45IDYxMi4wIEwxMzM0LjcgNjc3LjQiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNDg3LjMgNjI0LjcgTDEzNjEuNiA2ODUuNSIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE1MDQuNiA2MzcuNSBMMTM4OC41IDY5My43IiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTUyMi4wIDY1MC4yIEwxNDE1LjQgNzAxLjgiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNTM5LjMgNjYyLjkgTDE0NDIuMyA3MDkuOSIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE1NTYuNyA2NzUuNyBMMTQ2OS4xIDcxOC4wIiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTU3NC4xIDY4OC40IEwxNDk2LjAgNzI2LjIiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNTkxLjQgNzAxLjEgTDE1MjIuOSA3MzQuMyIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE2MDguOCA3MTMuOSBMMTU0OS44IDc0Mi40IiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTYyNi4xIDcyNi42IEwxNTc2LjcgNzUwLjUiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNjQzLjUgNzM5LjMgTDE2MDMuNSA3NTguNyIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE2NjAuOSA3NTIuMSBMMTYzMC40IDc2Ni44IiBzdHJva2U9IiM3NDgzOGUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTY3OC4yIDc2NC44IEwxNjU3LjMgNzc0LjkiIHN0cm9rZT0iIzc0ODM4ZSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNjk1LjYgNzc3LjUgTDE2ODQuMiA3ODMuMCIgc3Ryb2tlPSIjNzQ4MzhlIiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEyNTIuMCA0ODQuOCBMMTM2Ny40IDUzOS4yIiBzdHJva2U9IiM3ZDhiOTUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTIzMy40IDQ5My44IEwxNDM1LjIgNTg4LjkiIHN0cm9rZT0iIzdkOGI5NSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMjE0LjggNTAyLjggTDE1MDMuMCA2MzguNyIgc3Ryb2tlPSIjN2Q4Yjk1IiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTExOTYuMiA1MTEuOCBMMTU3MC44IDY4OC40IiBzdHJva2U9IiM3ZDhiOTUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTE3Ny42IDUyMC44IEwxNjM4LjYgNzM4LjEiIHN0cm9rZT0iIzdkOGI5NSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMTU5LjAgNTI5LjggTDE3MDYuNCA3ODcuOSIgc3Ryb2tlPSIjN2Q4Yjk1IiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTExNDAuNCA1MzguOCBMMTYwMS40IDc1Ni4xIiBzdHJva2U9IiM3ZDhiOTUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTEyMS44IDU0Ny44IEwxNDk2LjQgNzI0LjQiIHN0cm9rZT0iIzdkOGI5NSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMTAzLjIgNTU2LjggTDEzOTEuNCA2OTIuNyIgc3Ryb2tlPSIjN2Q4Yjk1IiBzdHJva2Utd2lkdGg9IjAuNyIgb3BhY2l0eT0iMC43IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEwODQuNiA1NjUuOCBMMTI4Ni40IDY2MC45IiBzdHJva2U9IiM3ZDhiOTUiIHN0cm9rZS13aWR0aD0iMC43IiBvcGFjaXR5PSIwLjciIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTA2Ni4wIDU3NC44IEwxMTgxLjQgNjI5LjIiIHN0cm9rZT0iIzdkOGI5NSIgc3Ryb2tlLXdpZHRoPSIwLjciIG9wYWNpdHk9IjAuNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMDQ1LjAgNjI5LjUgTDE3MTEuMSA4MzUuNSIgc3Ryb2tlPSIjMjgzNTQxIiBzdHJva2Utd2lkdGg9IjEuMjUiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMDQ1LjAgNjE4LjggTDE3MTEuMSA4MjQuOCIgc3Ryb2tlPSIjMjgzNTQxIiBzdHJva2Utd2lkdGg9IjEuMjUiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMDQ1LjAgNjA4LjAgTDE3MTEuMSA4MTQuMCIgc3Ryb2tlPSIjMjgzNTQxIiBzdHJva2Utd2lkdGg9IjEuMjUiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMDU2LjggNjMwLjMgTDEwNjEuNyA2MzIuNiIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEwODIuMSA2MzguMSBMMTA4Ny4wIDY0MC40IiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTEwNy40IDY0NS45IEwxMTEyLjMgNjQ4LjIiIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMTMyLjcgNjUzLjcgTDExMzcuNiA2NTYuMCIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTExNTguMCA2NjEuNSBMMTE2Mi45IDY2My45IiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTE4My4zIDY2OS40IEwxMTg4LjIgNjcxLjciIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMjA4LjYgNjc3LjIgTDEyMTMuNSA2NzkuNSIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEyMzMuOSA2ODUuMCBMMTIzOC44IDY4Ny4zIiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTI1OS4yIDY5Mi44IEwxMjY0LjEgNjk1LjEiIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMjg0LjUgNzAwLjcgTDEyODkuNCA3MDMuMCIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEzMDkuOCA3MDguNSBMMTMxNC43IDcxMC44IiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTMzNS4xIDcxNi4zIEwxMzQwLjAgNzE4LjYiIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMzYwLjQgNzI0LjEgTDEzNjUuMyA3MjYuNCIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEzODUuNyA3MzEuOSBMMTM5MC42IDczNC4zIiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTQxMS4wIDczOS44IEwxNDE1LjkgNzQyLjEiIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNDM2LjIgNzQ3LjYgTDE0NDEuMSA3NDkuOSIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE0NjEuNSA3NTUuNCBMMTQ2Ni40IDc1Ny43IiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTQ4Ni44IDc2My4yIEwxNDkxLjcgNzY1LjUiIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNTEyLjEgNzcxLjEgTDE1MTcuMCA3NzMuNCIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE1MzcuNCA3NzguOSBMMTU0Mi4zIDc4MS4yIiBzdHJva2U9IiNjMGNhZDIiIHN0cm9rZS13aWR0aD0iMS40IiBvcGFjaXR5PSIwLjgiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTU2Mi43IDc4Ni43IEwxNTY3LjYgNzg5LjAiIHN0cm9rZT0iI2MwY2FkMiIgc3Ryb2tlLXdpZHRoPSIxLjQiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xNTg4LjAgNzk0LjUgTDE1OTIuOSA3OTYuOCIgc3Ryb2tlPSIjYzBjYWQyIiBzdHJva2Utd2lkdGg9IjEuNCIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBvbHlnb24gcG9pbnRzPSIxMjU2LjAsNTI1LjkgMTE1My4wLDU3NS43IDExNTMuMCw1NjIuOSAxMjU2LjAsNTEzLjEiIGZpbGw9IiM1MzVmNmEiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjExNTMuMCw1NzUuNyAxNTMxLjYsNzE2LjggMTUzMS42LDcwNC4xIDExNTMuMCw1NjIuOSIgZmlsbD0iIzY1NzI3YyIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI1Ni4wLDUxMy4xIDE1NTYuNCw2OTIuMSAxNTMxLjYsNzA0LjEgMTE1My4wLDU2Mi45IiBmaWxsPSIjYzBjOWQwIiBzdHJva2U9IiNiOWMzY2IiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI1NC4zLDUyMC42IDExNjguNyw1NjIuMCAxMTY4LjcsNTQ4LjMgMTI1NC4zLDUwNi45IiBmaWxsPSIjNTM1ZjZhIiBzdHJva2U9IiM1MjYxNmIiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMTY4LjcsNTYyLjAgMTQ0Ni4xLDY2OC41IDE0NDYuMSw2NTQuOCAxMTY4LjcsNTQ4LjMiIGZpbGw9IiM2NTcyN2MiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyNTQuMyw1MDYuOSAxNDgwLjksNjM4LjAgMTQ0Ni4xLDY1NC44IDExNjguNyw1NDguMyIgZmlsbD0iI2MwYzlkMCIgc3Ryb2tlPSIjYjljM2NiIiBzdHJva2Utd2lkdGg9IjAuNzUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyNTYuNiw1MTQuNSAxMTg0LjYsNTQ5LjMgMTE4NC42LDUzNS42IDEyNTYuNiw1MDAuOCIgZmlsbD0iIzUzNWY2YSIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTE4NC42LDU0OS4zIDEzODIuOCw2MjcuMyAxMzgyLjgsNjEzLjYgMTE4NC42LDUzNS42IiBmaWxsPSIjNjU3MjdjIiBzdHJva2U9IiM1MjYxNmIiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjU2LjYsNTAwLjggMTQyMi40LDU5NC40IDEzODIuOCw2MTMuNiAxMTg0LjYsNTM1LjYiIGZpbGw9IiNjMGM5ZDAiIHN0cm9rZT0iI2I5YzNjYiIgc3Ryb2tlLXdpZHRoPSIwLjc1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjYyLjksNTA5LjEgMTIwMi4xLDUzOC41IDEyMDIuMSw1MjQuOCAxMjYyLjksNDk1LjQiIGZpbGw9IiM1MzVmNmEiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyMDIuMSw1MzguNSAxMzQyLjUsNTk3LjAgMTM0Mi41LDU4My4yIDEyMDIuMSw1MjQuOCIgZmlsbD0iIzY1NzI3YyIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI2Mi45LDQ5NS40IDEzODcuMSw1NjEuNiAxMzQyLjUsNTgzLjIgMTIwMi4xLDUyNC44IiBmaWxsPSIjYzBjOWQwIiBzdHJva2U9IiNiOWMzY2IiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI2OC4zLDUwMi4xIDEyMTYuMyw1MjcuMyAxMjE2LjMsNTE0LjYgMTI2OC4zLDQ4OS4zIiBmaWxsPSIjNTM1ZjZhIiBzdHJva2U9IiM1MjYxNmIiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjE2LjMsNTI3LjMgMTMxOS45LDU3MS40IDEzMTkuOSw1NTguNyAxMjE2LjMsNTE0LjYiIGZpbGw9IiM2NTcyN2MiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyNjguMyw0ODkuMyAxMzYyLjEsNTM4LjMgMTMxOS45LDU1OC43IDEyMTYuMyw1MTQuNiIgZmlsbD0iI2MwYzlkMCIgc3Ryb2tlPSIjYjljM2NiIiBzdHJva2Utd2lkdGg9IjAuNzUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyNzYuMiw1MDQuMyAxMjQ3LjYsNTE4LjEgMTI0Ny42LDQ1Ny4zIDEyNzYuMiw0NDMuNSIgZmlsbD0iIzQwNGM1NyIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI0Ny42LDUxOC4xIDEyODEuMiw1MzMuOSAxMjgxLjIsNDczLjIgMTI0Ny42LDQ1Ny4zIiBmaWxsPSIjNjY3NTgxIiBzdHJva2U9IiM1MjYxNmIiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjc2LjIsNDQzLjUgMTMwOS44LDQ1OS40IDEyODEuMiw0NzMuMiAxMjQ3LjYsNDU3LjMiIGZpbGw9IiNhOGIzYmQiIHN0cm9rZT0iI2I5YzNjYiIgc3Ryb2tlLXdpZHRoPSIwLjc1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjg5LjMsNDI3LjggMTIxNC45LDQ2My44IDEyMTQuOSw0NTAuMSAxMjg5LjMsNDE0LjEiIGZpbGw9IiM1MzVmNmEiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyMTQuOSw0NjMuOCAxMjY4LjgsNDg5LjIgMTI2OC44LDQ3NS41IDEyMTQuOSw0NTAuMSIgZmlsbD0iIzY1NzI3YyIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI4OS4zLDQxNC4xIDEzNDMuMiw0MzkuNSAxMjY4LjgsNDc1LjUgMTIxNC45LDQ1MC4xIiBmaWxsPSIjYzBjOWQwIiBzdHJva2U9IiNiOWMzY2IiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTI4OS4wLDQxNi45IDEyMjAuOCw0NDkuOSAxMjIwLjgsNDM4LjEgMTI4OS4wLDQwNS4xIiBmaWxsPSIjMzU0NjU0IiBzdHJva2U9IiM1MjYxNmIiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjIwLjgsNDQ5LjkgMTI2OS44LDQ3My4wIDEyNjkuOCw0NjEuMyAxMjIwLjgsNDM4LjEiIGZpbGw9IiMzYzUzNjYiIHN0cm9rZT0iIzUyNjE2YiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyODkuMCw0MDUuMSAxMzM4LjAsNDI4LjMgMTI2OS44LDQ2MS4zIDEyMjAuOCw0MzguMSIgZmlsbD0iIzg3OTlhNiIgc3Ryb2tlPSIjYjljM2NiIiBzdHJva2Utd2lkdGg9IjAuNzUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjEiLz48cG9seWdvbiBwb2ludHM9IjEyODkuOCw0MDEuNCAxMjEzLjAsNDM4LjYgMTIxMy4wLDQyOC44IDEyODkuOCwzOTEuNiIgZmlsbD0iIzUzNWY2YSIgc3Ryb2tlPSIjNTI2MTZiIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMSIvPjxwb2x5Z29uIHBvaW50cz0iMTIxMy4wLDQzOC42IDEyNjkuMCw0NjUuMCAxMjY5LjAsNDU1LjIgMTIxMy4wLDQyOC44IiBmaWxsPSIjNjU3MjdjIiBzdHJva2U9IiM1MjYxNmIiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBvbHlnb24gcG9pbnRzPSIxMjg5LjgsMzkxLjYgMTM0NS44LDQxOC4wIDEyNjkuMCw0NTUuMiAxMjEzLjAsNDI4LjgiIGZpbGw9IiNjMGM5ZDAiIHN0cm9rZT0iI2I5YzNjYiIgc3Ryb2tlLXdpZHRoPSIwLjc1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIxIi8+PHBhdGggZD0iTTEyMjIuNiA0NDguMSBMMTIyMi42IDQ0MC4zIiBzdHJva2U9IiNiMGQ5ZWUiIHN0cm9rZS13aWR0aD0iMS4xIiBvcGFjaXR5PSIwLjkiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTIyOS42IDQ1MS40IEwxMjI5LjYgNDQzLjYiIHN0cm9rZT0iI2IwZDllZSIgc3Ryb2tlLXdpZHRoPSIxLjEiIG9wYWNpdHk9IjAuOSIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMjM2LjYgNDU0LjcgTDEyMzYuNiA0NDYuOSIgc3Ryb2tlPSIjYjBkOWVlIiBzdHJva2Utd2lkdGg9IjEuMSIgb3BhY2l0eT0iMC45IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEyNDMuNiA0NTguMCBMMTI0My42IDQ1MC4yIiBzdHJva2U9IiNiMGQ5ZWUiIHN0cm9rZS13aWR0aD0iMS4xIiBvcGFjaXR5PSIwLjkiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTI1MC42IDQ2MS4zIEwxMjUwLjYgNDUzLjUiIHN0cm9rZT0iI2IwZDllZSIgc3Ryb2tlLXdpZHRoPSIxLjEiIG9wYWNpdHk9IjAuOSIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMjU3LjYgNDY0LjYgTDEyNTcuNiA0NTYuOCIgc3Ryb2tlPSIjYjBkOWVlIiBzdHJva2Utd2lkdGg9IjEuMSIgb3BhY2l0eT0iMC45IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEyNjQuNiA0NjcuOSBMMTI2NC42IDQ2MC4xIiBzdHJva2U9IiNiMGQ5ZWUiIHN0cm9rZS13aWR0aD0iMS4xIiBvcGFjaXR5PSIwLjkiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMTI5NS4zIDQwOS4wIEwxMjk1LjMgMzg4LjQiIHN0cm9rZT0iI2E0YjBiOSIgc3Ryb2tlLXdpZHRoPSIxLjMiIG9wYWNpdHk9IjAuOCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMjQ5LjUgNDMxLjIgTDEyNDkuNSA0MTAuNiIgc3Ryb2tlPSIjYTRiMGI5IiBzdHJva2Utd2lkdGg9IjEuMyIgb3BhY2l0eT0iMC44IiBmaWxsPSJub25lIi8+PHBvbHlnb24gcG9pbnRzPSIxMjQ1LjYsNTI4LjIgMTIyNy43LDUzNi45IDEyMjcuNyw1MTAuNCAxMjQ1LjYsNTAxLjciIGZpbGw9IiM2OWM4ZmYiIHN0cm9rZT0iI2E4ZTJmZiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOTUiLz48cG9seWdvbiBwb2ludHM9IjEyMjAuOCw1NDAuMiAxMjAyLjksNTQ4LjkgMTIwMi45LDUyMi40IDEyMjAuOCw1MTMuNyIgZmlsbD0iIzY5YzhmZiIgc3Ryb2tlPSIjYThlMmZmIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45NSIvPjxwb2x5Z29uIHBvaW50cz0iMTE5Ni4wLDU1Mi4yIDExNzguMSw1NjAuOSAxMTc4LjEsNTM0LjQgMTE5Ni4wLDUyNS43IiBmaWxsPSIjNjljOGZmIiBzdHJva2U9IiNhOGUyZmYiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjk1Ii8+PHBvbHlnb24gcG9pbnRzPSIxMTcxLjIsNTY0LjIgMTE1My4zLDU3Mi45IDExNTMuMyw1NDYuNCAxMTcxLjIsNTM3LjciIGZpbGw9IiM2OWM4ZmYiIHN0cm9rZT0iI2E4ZTJmZiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOTUiLz48cG9seWdvbiBwb2ludHM9IjExNDYuNCw1NzYuMiAxMTI4LjUsNTg0LjkgMTEyOC41LDU1OC40IDExNDYuNCw1NDkuNyIgZmlsbD0iIzY5YzhmZiIgc3Ryb2tlPSIjYThlMmZmIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45NSIvPjxwb2x5Z29uIHBvaW50cz0iMTEyMS42LDU4OC4yIDExMDMuNyw1OTYuOSAxMTAzLjcsNTcwLjQgMTEyMS42LDU2MS43IiBmaWxsPSIjNjljOGZmIiBzdHJva2U9IiNhOGUyZmYiIHN0cm9rZS13aWR0aD0iMC44IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjk1Ii8+PHBvbHlnb24gcG9pbnRzPSIxMDk2LjgsNjAwLjIgMTA3OC45LDYwOC45IDEwNzguOSw1ODIuNCAxMDk2LjgsNTczLjciIGZpbGw9IiM2OWM4ZmYiIHN0cm9rZT0iI2E4ZTJmZiIgc3Ryb2tlLXdpZHRoPSIwLjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIG9wYWNpdHk9IjAuOTUiLz48cG9seWdvbiBwb2ludHM9IjEwNzIuMCw2MTIuMiAxMDU0LjEsNjIwLjkgMTA1NC4xLDU5NC40IDEwNzIuMCw1ODUuNyIgZmlsbD0iIzY5YzhmZiIgc3Ryb2tlPSIjYThlMmZmIiBzdHJva2Utd2lkdGg9IjAuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9InVybCgjc2hhZGUpIi8+PC9zdmc+\") !important; background-size: cover !important; background-position: center center !important; background-repeat: no-repeat !important; }";
  (document.head || document.documentElement).appendChild(menuStyle);
  // Reapply title presentation after the game reloads or rebuilds its menu.
  try {
    const backdrop = menuStyle.textContent.match(/url\("([^"]+)"\)/)?.[1];
    let paintedMenu = null;
    let titleActive = false;
    let previousMusic = null;
    let tag = null;
    let originalTag = '';
    function clearMenuPaint() {
      if (!paintedMenu) return;
      for (const property of ['background-image','background-color','background-size',
        'background-position','background-repeat']) paintedMenu.style.removeProperty(property);
      paintedMenu = null;
    }
    function syncImperialMenu() {
      const title = !!globalThis.__menus?.title || !!document.body?.classList.contains('menu-title');
      const home = title ? document.querySelector('#menu.menu-root.title.home') : null;
      if (paintedMenu && paintedMenu !== home) clearMenuPaint();
      if (home && backdrop && paintedMenu !== home) {
        home.style.setProperty('background-color','#101820','important');
        home.style.setProperty('background-image','url("' + backdrop + '")','important');
        home.style.setProperty('background-size','cover','important');
        home.style.setProperty('background-position','center center','important');
        home.style.setProperty('background-repeat','no-repeat','important');
        paintedMenu = home;
      }
      const currentTag = home?.querySelector('.m-word .m-tag') || null;
      if (tag !== currentTag) {
        if (tag?.isConnected) tag.textContent = originalTag;
        tag = currentTag;
        originalTag = tag?.textContent || '';
      }
      if (tag && tag.textContent !== 'IN A GALAXY FARTHER AND FARTHER AWAY')
        tag.textContent = 'IN A GALAXY FARTHER AND FARTHER AWAY';
      const music = globalThis.__sys?.audio?.music;
      if (title && typeof music === 'function') {
        if (!titleActive) {
          const forced = music.state?.().forced;
          previousMusic = forced === 'title' ? null : forced || null;
          titleActive = true;
        }
        if (music.state?.().forced !== 'title') music('title');
      } else if (!title && titleActive) {
        if (typeof music === 'function' && music.state?.().forced === 'title') music(previousMusic);
        titleActive = false;
        previousMusic = null;
      }
    }
    let pendingMenuSync = false;
    const queueMenuSync = () => {
      if (pendingMenuSync) return;
      pendingMenuSync = true;
      requestAnimationFrame(() => { pendingMenuSync = false; syncImperialMenu(); });
    };
    const menuObserver = new MutationObserver(queueMenuSync);
    menuObserver.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
    setInterval(syncImperialMenu,1000);
    queueMenuSync();
  } catch (error) { api.warn('Imperial menu restoration: ' + error); }

  const pictures = ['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'];
  const rolePictures = {"medic": ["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"], "gunner": ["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"], "leader": ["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"]};
  const squadRole = new Map();
  const femaleNames = new Set(["Mara","Lena","Yuki","Asha","Dara","Faye","Hana","Mina","Oya","Rhea","Tamsin","Vera","Yara","Anouk","Darya","Freya","Ada","Dasha","Ilse","Nadia","Sasha","Tess","Zara","Kira","Lina","Maya","Nia","Sofia","Ines","Elif"]);
  const maleNames = new Set(["Idris","Tomas","Dmitri","Bram","Cole","Ezra","Ilya","Kofi","Nils","Udo","Zeno","Bastien","Chidi","Emeka","Gael","Jun","Lior","Sami","Pax","Quill","Xan","Wren"]);
  function previewVariant(key) {
    if (String(key || '').endsWith(':leader')) return 0;
    const name = String(key || '').split(':')[1] || '';
    const first = name.trim().split(/\s+/)[0];
    if (femaleNames.has(first)) return 1;
    if (maleNames.has(first)) return 0;
    let hash = 0;
    for (const ch of name) hash = (Math.imul(hash, 31) + ch.charCodeAt(0)) | 0;
    return hash & 1;
  }
  const squad = new Map();
  // Paint only the recruitment loadout preview. Keep the native equipment layer.
  const imperialDollStates = new WeakMap();
  const dollImages = new Map();
  function paintImperialRecruitDolls() {
    for (const canvas of document.querySelectorAll('.rc .lo-well canvas[data-lo-doll][data-drawn]')) {
      if (canvas.width !== 64 || canvas.height !== 100) continue;
      const card = canvas.closest('.rc')?.querySelector('.rc-card canvas[data-portrait]');
      const portraitKey = card?.dataset.portrait || '';
      const key = canvas.dataset.loDoll || '';
      const role = portraitKey.startsWith('c:') ? portraitKey.split(':').at(-1) : key.split(':').at(-2);
      const female = squad.get(portraitKey) ?? previewVariant(portraitKey);
      const dollFaction = menuFaction();
      const signature = key + '|' + portraitKey + '|' + dollFaction;
      if (imperialDollStates.get(canvas) === signature) continue;
      const ctx = canvas.getContext('2d');
      if (!ctx) continue;
      if (dollFaction === 'trade' || dollFaction === 'rebel') {
        // Droids and Rebel troopers: draw the faction figure in place of the Imperial recolour.
        const pack = FACTION_DOLLS[dollFaction], data = role === 'leader' ? pack.leader : pack.base;
        let im = dollImages.get(data);
        if (!im) { im = new Image(); im.src = 'data:image/png;base64,' + data; dollImages.set(data, im); }
        if (!im.complete || !im.naturalWidth) { schedule(); continue; }
        ctx.clearRect(0, 0, 64, 100);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(im, 0, 0, 64, 100);
        imperialDollStates.set(canvas, signature);
        continue;
      }
      let img;
      try { img = ctx.getImageData(0, 0, 64, 100); } catch (_) { continue; }
      const pixels = img.data, original = new Uint8ClampedArray(pixels);
      const cloth = ['4d5848','3c4638','1d2226','2c3338','5a5040','424c40','3a4248',
        '5d6a4e','4b5640','3d4840','2e372f','4d5a50','4a5358','5e686e',
        '7c858a','9aa3a8','6c7478','2e3830'];
      const body = new Set(cloth.map(x => parseInt(x,16)));
      const colours = {
        black:'20262b', dark:'303940', shade:'69757d', gray:'929da4',
        white:'e5e8e8', light:'f4f5f2', gold:'c9a34f', red:'a74b43',
        teal:'61aeb3', orange:'bf743c', blue:'688aa1'
      };
      const rgb = hex => [(parseInt(hex,16)>>16)&255,(parseInt(hex,16)>>8)&255,parseInt(hex,16)&255];
      const palette = Object.fromEntries(Object.entries(colours).map(([k,v])=>[k,rgb(v)]));
      function sourceColour(i) { return (original[i]<<16)|(original[i+1]<<8)|original[i+2]; }
      function isBody(i) { return original[i+3] && body.has(sourceColour(i)); }
      function set(i,c) { pixels[i]=c[0];pixels[i+1]=c[1];pixels[i+2]=c[2];pixels[i+3]=255; }
      // Recolour the native fabric and boots without changing equipment pixels.
      for(let y=22;y<95;y++) for(let x=12;x<52;x++) {
        if(y>=42 && y<=55) continue;
        const i=(y*64+x)*4;
        if(isBody(i)) set(i,palette[y>=88?'black':'dark']);
      }
      function rect(name,x,y,w,h,force=false) {
        const c=palette[name];
        for(let yy=y;yy<y+h;yy++) for(let xx=x;xx<x+w;xx++) {
          if(xx<0||xx>=64||yy<0||yy>=100)continue;
          const i=(yy*64+xx)*4;
          if(force || isBody(i) || original[i+3]===0) set(i,c);
        }
      }
      // Helmet silhouette and visor.
      for(let y=2;y<22;y++)for(let x=22;x<43;x++){
        const i=(y*64+x)*4;pixels[i]=pixels[i+1]=pixels[i+2]=pixels[i+3]=0;
      }
      rect('black',27,2,10,1,true);rect('black',25,3,14,2,true);
      rect('black',24,5,16,12,true);rect('black',25,17,14,3,true);
      rect('black',female?28:27,20,female?8:10,2,true);
      rect('gray',26,5,12,4,true);rect('white',27,4,10,4,true);
      rect('white',25,8,14,4,true);rect('light',29,5,6,3,true);
      rect('black',24,11,16,3,true);rect('shade',25,11,14,1,true);
      rect('black',26,13,12,3,true);rect('white',28,15,8,3,true);
      rect('gray',25,15,3,3,true);rect('gray',36,15,3,3,true);
      rect('white',27,18,10,2,true);rect('black',29,18,6,2,true);
      rect('shade',30,19,4,1,true);rect('white',23,12,2,4,true);
      rect('white',39,12,2,4,true);rect('shade',25,18,2,2,true);
      rect('shade',37,18,2,2,true);
      // Chest plates and shoulder shells.
      const left=female?22:21, width=female?20:22;
      rect('black',left,23,width,18);rect('shade',left+1,24,width-2,16);
      rect('white',left+2,24,width-4,11);rect('light',left+3,25,width-6,2);
      rect('gray',left+2,35,width-4,4);rect('black',30,27,3,3);
      rect('gray',30,30,3,4);rect('white',left+3,36,5,2);
      rect('white',35,36,5,2);
      for(const x of [13,44]){
        rect('black',x,24,7,8);rect('shade',x,25,7,6);
        rect('white',x+1,24,5,5);rect('light',x+2,24,3,2);
        rect('gray',x+1,35,5,6);rect('white',x+1,35,4,5);
      }
      const accents={leader:'gold',gunner:'blue',medic:'red',engineer:'orange',recon:'teal'};
      const accent=accents[role];
      if(accent){
        rect(accent,14,25,4,2);
        if(role==='medic'){rect('white',15,24,2,5);rect('white',14,26,4,1);}
        if(role==='leader')rect('gold',25,8,4,1,true);
        if(role==='recon')rect('teal',26,12,4,1,true);
        if(role==='gunner')rect('shade',44,30,7,2);
        if(role==='engineer')rect('orange',36,28,3,3);
      }
      // Greaves and knee plates. The central equipment band stays native.
      for(const x of [22,33]){
        rect('black',x,67,9,21);rect('shade',x+1,68,7,19);
        rect('white',x+1,69,6,15);rect('light',x+2,70,2,11);
        rect('gray',x+6,70,2,15);rect('white',x+1,64,7,4);
      }
      ctx.putImageData(img,0,0);
      imperialDollStates.set(canvas,signature);
    }
  }

  // The new-campaign screen has no loaded game yet: read the faction from the megaship button that is selected.
  let lastMenuFaction='';
  let clickedMegaship='', rawMega='';
  const MEGA=[['trade',/trade\s+federation/i],['rebel',/rebel\s+interregnum/i],['empire',/imperial\s+star\s+destroyer/i],['bulwark',/^\s*bulwark\s*$/i]];
  const megaOf=t=>{const h=MEGA.find(([,re])=>re.test(t||''));return h?h[0]:'';};
  document.addEventListener('click',e=>{
    try{
      for(let el=e.target;el&&el!==document.body;el=el.parentElement){
        const t=(el.textContent||'').trim();
        if(t.length<48&&megaOf(t)){clickedMegaship=megaOf(t);return;}
      }
    }catch(_){}
  },true);
  function menuFaction() {
    try {
      if (!document.querySelector('.m-crew')) return FACTION;
      if (clickedMegaship) { rawMega=clickedMegaship; return clickedMegaship==='bulwark'?'empire':clickedMegaship; }
      // Before any click: the selected button is the one whose look differs from the other three.
      const btns=[...document.querySelectorAll('button,[role="button"]')].filter(b=>(b.textContent||'').trim().length<48&&megaOf(b.textContent));
      if (btns.length<3) return FACTION;
      const sig=b=>{const c=getComputedStyle(b);return [b.className,b.getAttribute('aria-pressed'),b.getAttribute('aria-selected'),c.backgroundColor,c.backgroundImage,c.color].join('|');};
      const sigs=btns.map(sig),count=new Map();
      for(const x of sigs)count.set(x,(count.get(x)||0)+1);
      const odd=btns.filter((b,i)=>count.get(sigs[i])===1);
      if (odd.length!==1) return FACTION;
      const m=megaOf(odd[0].textContent);
      rawMega=m;
      return m==='bulwark'?'empire':m||FACTION;
    } catch(_) { return FACTION; }
  }
  // The New Campaign crew list shows generic names: swap in faction names (Empire and Trade Federation serials; others keep the game's names).
  const NAME_RE=/^[A-Z]\.\s*[A-Za-z'\u2019-]+$/;
  const crewText=new WeakMap();   // text node -> the game's own name
  function crewWant(base,f){
    const mk=globalThis.__imperialSerialFor;
    // Trade Federation: letter + four digits. Empire (Star Destroyer): the Imperial serial pool. Rebels and the Bulwark keep the game's names.
    if(mk&&(f==='trade'||(f==='empire'&&rawMega!=='bulwark')))return mk(base,f,true);
    return base;
  }
  function renameMenuCrew(f) {
    try {
      for(const root of [document.body]){
        const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
        let n;const nodes=[];
        while((n=walker.nextNode()))nodes.push(n);
        for(const node of nodes){
          const raw=node.nodeValue||'';
          const txt=raw.trim();
          let base=crewText.get(node);
          if(!base){
            if(!NAME_RE.test(txt))continue;
            base=txt;crewText.set(node,base);
          }
          const want=crewWant(base,f);
          if(txt!==want)node.nodeValue=raw.replace(txt,want);
        }
        // Names split over several elements ("S." and "Venn"): join them under the first one.
        for(const el of root.querySelectorAll('*')){
          if(el.children.length<2||el.dataset.imperialOrigName===undefined&&!NAME_RE.test((el.textContent||'').trim()))continue;
          if(el.querySelector('canvas,img'))continue;
          const t=(el.textContent||'').trim();
          const orig=el.dataset.imperialOrigName;
          if(!orig&&!NAME_RE.test(t))continue;
          const base=orig||t;
          const want=crewWant(base,f);
          if(!orig)el.dataset.imperialOrigName=base;
          if(t!==want)el.textContent=want;
        }
      }
    } catch(_) {}
  }
  // Switching megaship re-rolls the galaxy seed once so the Your Dropnauts list is rebuilt for that faction.
  function watchMegaship() {
    try {
      const f=menuFaction();
      if (lastMenuFaction && f!==lastMenuFaction) {
        const seed=[...document.querySelectorAll('input')].find(i=>/^\d{5,}$/.test(String(i.value||'')));
        const dice=seed && (seed.parentElement?.querySelector('button')||seed.nextElementSibling);
        if (dice && typeof dice.click==='function') dice.click();
      }
      lastMenuFaction=f;
      // New campaigns are built from the tables as they stand when Launch is pressed, so switch them now.
      if (f!==FACTION||appliedFaction!==f) { FACTION=f; try{applyFactionTables();}catch(_){} }
    } catch(_) {}
  }
  setInterval(()=>{
    if (document.querySelector('.m-crew')) { watchMegaship(); renameMenuCrew(menuFaction()); schedule(); }
    else {
      lastMenuFaction=''; clickedMegaship=''; rawMega='';
      // Ship screen (crew and recruitment lists): same naming as in the field.
      if (FACTION==='trade'||FACTION==='empire') renameMenuCrew(FACTION);
    }
  },400);

  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; paint(); });
  }
  function cardRole(canvas) {
    // The smallest ancestor that carries a role label is the crew card; if it holds two different labels we went too far.
    for (let el = canvas, n = 0; el && n < 8; n++, el = el.parentElement) {
      const found = new Set((el.textContent || '').toLowerCase().match(/drop\s*leader|medic|gunner|engineer|recon|rifleman/g) || []);
      if (!found.size) continue;
      if (found.size > 1) return undefined;
      const w = [...found][0];
      return /leader/.test(w) ? 'leader' : w === 'medic' ? 'medic' : w === 'gunner' ? 'gunner' : undefined;
    }
    return undefined;
  }
  function paint() {
    paintImperialRecruitDolls();
    for (const canvas of document.querySelectorAll('canvas[data-portrait]')) {
      const recruit = canvas.closest('.rc-cand, .rc-desk');
      const preview = canvas.closest('.m-crew') || recruit;
      let variant, fbRole;
      if (preview) {
        variant = previewVariant(canvas.dataset.portrait);
      } else {
        variant = squad.get(canvas.dataset.portrait);
        if (variant == null) {
          // On the ship screen the tactical game is not running, so the squad table is empty: fall back to the card's own role label.
          const k = canvas.dataset.portrait || '';
          if (!/^u\d+$/.test(k)) continue;
          variant = parseInt(k.slice(1), 10) % 2;
          fbRole = cardRole(canvas);
        }
      }
      const pk = canvas.dataset.portrait || '';
      const rr = preview ? (/:(medic|gunner|leader)$/.exec(pk)||[])[1] : (squadRole.get(pk) || fbRole);
      const pf = preview ? menuFaction() : FACTION;
      const src = 'data:image/png;base64,' + (pf==='trade' ? (FACTION_PORTRAITS[rr]||FACTION_PORTRAITS.base)
        : pf==='rebel' ? ((REBEL_PORTRAITS[variant?'f':'m'][rr]||REBEL_PORTRAITS[variant?'f':'m'].base))
        : ((rr && rolePictures[rr] && rolePictures[rr][variant]) || pictures[variant]));
      // Recruitment cards use a native art layer above their procedural canvas.
      // Keep the Imperial image independent of the game's art-loading state.
      const recruitArt = recruit && canvas.closest('.dz-art');
      if (recruitArt) {
        let portrait = recruitArt.querySelector('[data-imperial-recruit-image]');
        if (!portrait) {
          portrait = document.createElement('img');
          portrait.dataset.imperialRecruitImage = '1';
          portrait.alt = '';
          portrait.setAttribute('aria-hidden', 'true');
          for (const [property, value] of Object.entries({
            position:'absolute', inset:'0', width:'100%', height:'100%',
            'object-fit':'contain', 'object-position':'center',
            'image-rendering':'pixelated', display:'block', visibility:'visible',
            opacity:'1', 'pointer-events':'none', 'z-index':'2'
          })) portrait.style.setProperty(property, value, 'important');
          recruitArt.appendChild(portrait);
        }
        if (portrait.getAttribute('src') !== src) portrait.setAttribute('src', src);
        const nativeArt = recruitArt.querySelector('.dz-art__i');
        if (nativeArt) nativeArt.style.setProperty('display', 'none', 'important');
        canvas.style.setProperty('display', 'none', 'important');
        continue;
      }
      let image = canvas.nextElementSibling;
      if (!image || image.dataset.imperialImage !== '1') {
        const size = getComputedStyle(canvas);
        image = document.createElement('img');
        image.dataset.imperialImage = '1';
        image.className = canvas.className;
        image.alt = '';
        image.setAttribute('aria-hidden', 'true');
        image.style.setProperty('width', size.width, 'important');
        image.style.setProperty('height', size.height, 'important');
        image.style.setProperty('display', 'inline-block', 'important');
        image.style.setProperty('image-rendering', 'pixelated', 'important');
        canvas.after(image);
      }
      if (image.getAttribute('src') !== src) image.setAttribute('src', src);
      canvas.style.setProperty('display', 'none', 'important');
      const art = canvas.closest('.dz-art');
      if (art) {
        art.classList.remove('is-art');
        const original = art.querySelector('.dz-art__i');
        if (original) original.style.setProperty('display', 'none', 'important');
      }
    }
  }
  if (typeof document === 'undefined' || !document.documentElement) return;
  // The game re-shows its own portrait art between our repaints; hide it by rule so nothing flashes.
  try {
    const guard = document.createElement('style');
    guard.textContent = '.dz-art:has(img[data-imperial-image]) .dz-art__i,.dz-art:has(img[data-imperial-image]) canvas[data-portrait],.dz-art:has(img[data-imperial-recruit-image]) .dz-art__i,.dz-art:has(img[data-imperial-recruit-image]) canvas[data-portrait]{display:none !important}';
    document.head.appendChild(guard);
  } catch (_) {}
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes' && record.target.matches('canvas[data-lo-doll]'))
        imperialDollStates.delete(record.target);
    }
    schedule();
  });
  observer.observe(document.documentElement, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['data-portrait', 'data-drawn', 'data-lo-doll']
  });
  setInterval(schedule, 500);
  schedule();
  try {
    api.registerCampaignField('imperialForce', () => ({
      label: 'Imperial Force',
      lore: 'Imperial command veterans sent to the frontier.'
    }));
    api.registerSystem({
      name: 'imperialPortraitOverlay', every: 0.5,
      update(game) {
        squad.clear(); squadRole.clear();
        for (const u of game.squad || []) {
          if (u.id == null) continue;
          const voice = u.role==='leader' ? 'm4' : String(imperialOriginalVoices.get(u) || u.voice || '');
          squad.set('u' + u.id, /^f\d+$/.test(voice) ? 1 : 0);
          if (u.role==='medic'||u.role==='gunner'||u.role==='leader') squadRole.set('u' + u.id, u.role);
        }
        schedule();
      }
    });
  } catch (error) { api.warn('Imperial portrait hooks: ' + error); }

  // Imperial flight helmets for mounted walker drivers and gunners.
  try {
    const walkerCrewLooks = new WeakMap();
    function clearWalkerCrewLook(unit) {
      const state = walkerCrewLooks.get(unit);
      if (!state) return;
      state.group.parent?.remove(state.group);
      for (const [mesh, material] of state.originals) mesh.material = material;
      for (const material of state.materials) material.dispose?.();
      for (const geometry of state.geometries) geometry.dispose?.();
      walkerCrewLooks.delete(unit);
    }
    const CREW_LOOK={base: 5594207, 'parts': [['o', 0, 0.72, -0.01, 0.2, 0.215, 0.2, 15067368], ['o', 0, 0.65, 0.07, 0.15, 0.14, 0.14, 15067368], ['o', 0, 0.62, -0.1, 0.17, 0.15, 0.1, 12896973], ['b', 0, 0.735, 0.175, 0.27, 0.07, 0.07, 1316891], ['b', 0, 0.785, 0.165, 0.31, 0.025, 0.08, 12896973], ['b', 0, 0.69, 0.2, 0.2, 0.012, 0.02, 2765110], ['b', 0, 0.84, 0.02, 0.045, 0.03, 0.18, 11875629], ['b', 0, 0.795, 0.222, 0.05, 0.035, 0.012, 11875629], ['b', -0.196, 0.68, 0.02, 0.012, 0.07, 0.07, 11875629], ['b', 0.196, 0.68, 0.02, 0.012, 0.07, 0.07, 11875629], ['o', -0.2, 0.66, 0.0, 0.03, 0.06, 0.06, 9081237], ['o', 0.2, 0.66, 0.0, 0.03, 0.06, 0.06, 9081237], ['b', 0, 0.6, 0.205, 0.09, 0.05, 0.03, 4870742], ['c', -0.035, 0.575, 0.2, 0.016, 0.07, 0.016, 1316891, [1.5708, 0, 0]], ['c', 0.035, 0.575, 0.2, 0.016, 0.07, 0.016, 1316891, [1.5708, 0, 0]], ['b', 0, 0.53, 0.12, 0.14, 0.05, 0.09, 1316891], ['b', 0, 0.27, 0.17, 0.27, 0.25, 0.07, 2896179], ['b', 0, 0.34, 0.2, 0.2, 0.04, 0.012, 9081237], ['b', -0.07, 0.26, 0.215, 0.028, 0.3, 0.012, 1316891, [0, 0, 0.3]], ['b', 0.07, 0.26, 0.215, 0.028, 0.3, 0.012, 1316891, [0, 0, -0.3]], ['b', -0.085, 0.32, 0.22, 0.03, 0.03, 0.01, 11875629], ['b', 0.06, 0.2, 0.215, 0.05, 0.04, 0.01, 8160650], ['o', -0.285, 0.38, 0, 0.1, 0.065, 0.12, 9081237], ['o', 0.285, 0.38, 0, 0.1, 0.065, 0.12, 9081237], ['b', 0, 0.035, 0, 0.31, 0.05, 0.22, 1316891], ['b', 0, 0.035, 0.115, 0.06, 0.04, 0.03, 9081237], ['b', -0.15, 0.0, 0.08, 0.05, 0.07, 0.06, 2896179], ['b', 0.15, 0.0, 0.08, 0.05, 0.07, 0.06, 2896179], ['b', 0, 0.25, -0.19, 0.28, 0.36, 0.14, 3357244], ['b', 0, 0.12, -0.2, 0.2, 0.08, 0.05, 1316891]]};
    function applyWalkerCrewLook(unit) {
      const body = unit.body, upper = body?.upper;
      if (!upper?.constructor || !body?.g) return;
      const prior = walkerCrewLooks.get(unit);
      if (prior?.group.parent === upper) return;
      if (prior) clearWalkerCrewLook(unit);
      let sample;
      upper.traverse(o => {
        if (!sample && o.isMesh && o.geometry?.attributes?.position && o.material?.clone) sample = o;
      });
      if (!sample) return;
      const group = new upper.constructor(), originals = [], materials = [], geometries = [];
      const palette = {};
      function material(hex) {
        if (!palette[hex]) {
          const m = sample.material.clone();
          m.color?.setHex(hex);
          m.map = null;
          m.vertexColors = false;
          m.needsUpdate = true;
          palette[hex] = m;
          materials.push(m);
        }
        return palette[hex];
      }
      function shape(points, indices, hex) {
        const geo = sample.geometry.clone();
        for (const key of Object.keys(geo.attributes)) geo.deleteAttribute(key);
        geo.setIndex(null);
        const Position = sample.geometry.attributes.position.constructor;
        const vertices = [];
        for (const i of indices) vertices.push(...points[i]);
        geo.setAttribute('position', new Position(new Float32Array(vertices), 3));
        geo.computeVertexNormals();
        geo.computeBoundingSphere();
        const mesh = new sample.constructor(geo, material(hex));
        geometries.push(geo);
        group.add(mesh);
        return mesh;
      }
      function turn(v,r) {
        if (!r) return v;
        let [x,y,z]=v;
        const [rx,ry,rz]=r;
        let c=Math.cos(rx),s=Math.sin(rx);[y,z]=[y*c-z*s,y*s+z*c];
        c=Math.cos(ry);s=Math.sin(ry);[x,z]=[x*c+z*s,-x*s+z*c];
        c=Math.cos(rz);s=Math.sin(rz);[x,y]=[x*c-y*s,x*s+y*c];
        return [x,y,z];
      }
      function box(x,y,z,w,h,d,hex,rot) {
        const p = [];
        for (const a of [-1,1]) for (const b of [-1,1]) for (const c of [-1,1]) {
          const q=turn([a*w/2,b*h/2,c*d/2],rot);
          p.push([x+q[0],y+q[1],z+q[2]]);
        }
        shape(p,[0,1,3,0,3,2,4,6,7,4,7,5,0,4,5,0,5,1,2,3,7,2,7,6,0,2,6,0,6,4,1,5,7,1,7,3],hex);
      }
      function oval(x,y,z,rx,ry,rz,hex,rot) {
        const p=[], ix=[], n=12, m=8;
        for(let j=0;j<=m;j++) for(let i=0;i<n;i++) {
          const v=Math.PI*j/m, a=2*Math.PI*i/n;
          const q=turn([rx*Math.sin(v)*Math.cos(a),ry*Math.cos(v),rz*Math.sin(v)*Math.sin(a)],rot);
          p.push([x+q[0],y+q[1],z+q[2]]);
        }
        for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
          const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;
          ix.push(a,b,c,b,d,c);
        }
        shape(p,ix,hex);
      }
      function cyl(x,y,z,rx,h,rz,hex,rot) {
        const n=12,p=[],ix=[];
        for(const yy of [-.5,.5]) for(let i=0;i<n;i++){
          const a=2*Math.PI*i/n,q=turn([rx*Math.cos(a),yy*h,rz*Math.sin(a)],rot);
          p.push([x+q[0],y+q[1],z+q[2]]);
        }
        const c0=turn([0,-h/2,0],rot),c1=turn([0,h/2,0],rot);
        p.push([x+c0[0],y+c0[1],z+c0[2]],[x+c1[0],y+c1[1],z+c1[2]]);
        const mid=[x,y,z];
        const tris=[];
        for(let i=0;i<n;i++){const j=(i+1)%n;tris.push([i,n+i,j],[j,n+i,n+j],[2*n,j,i],[2*n+1,n+i,n+j]);}
        for(const t of tris){
          const [A,B,Cc]=t.map(k=>p[k]);
          const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[Cc[0]-A[0],Cc[1]-A[1],Cc[2]-A[2]];
          const nx=u[1]*v[2]-u[2]*v[1],ny=u[2]*v[0]-u[0]*v[2],nz=u[0]*v[1]-u[1]*v[0];
          const cx=(A[0]+B[0]+Cc[0])/3-mid[0],cy=(A[1]+B[1]+Cc[1])/3-mid[1],cz=(A[2]+B[2]+Cc[2])/3-mid[2];
          if(nx*cx+ny*cy+nz*cz>=0) ix.push(t[0],t[1],t[2]); else ix.push(t[0],t[2],t[1]);
        }
        shape(p,ix,hex);
      }
      const look=CREW_LOOK;
      for(const q of look.parts){
        const t=q[0];
        if(t==='b')box(q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);
        else if(t==='o')oval(q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);
        else cyl(q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);
      }
      const skip = body.gun;
      function darken(o) {
        if (o === skip) return;
        if (o.isMesh && o.material?.clone) {
          originals.push([o,o.material]);
          o.material = material(look.base);
        }
        for (const child of o.children || []) darken(child);
      }
      for (const node of [upper,body.legL,body.legR]) if (node) darken(node);
      upper.add(group);
      walkerCrewLooks.set(unit,{group,originals,materials,geometries});
    }

    api.registerSystem({
      name:'imperialWalkerCrewLooks', every:0.5,
      update(game){
        for(const vehicle of game.vehicles || []){
          if(!['picketWalker','bastionWalker'].includes(vehicle.kind))continue;
          for(const seat of vehicle.crew || []){
            const station=seat.seat || seat.want;
            if(!['pilot','driver','gunner'].includes(station) || !seat.u)continue;
            try{applyWalkerCrewLook(seat.u);}catch(_){}
          }
        }
      }
    });
  } catch(error){api.warn('Walker crew visuals: '+error);}

  // Imperial white walker bodies: re-colour the vanilla AT-AT / AT-ST body meshes to Imperial white (clones only, other vehicles untouched).
  try {
    let whiteMap = null, whiteTried = false;
    function makeWhiteMap(src) {
      if (whiteTried) return whiteMap;
      whiteTried = true;
      try {
        const img = src.image, w = img.width || img.naturalWidth, h = img.height || img.naturalHeight;
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
        const d = cx.getImageData(0, 0, w, h), p = d.data;
        for (let i = 0; i < p.length; i += 4) {
          const l = .3 * p[i] + .59 * p[i+1] + .11 * p[i+2];
          const v = Math.min(255, 150 + l * .62);
          p[i] = v * .98; p[i+1] = v; p[i+2] = Math.min(255, v * 1.02);
        }
        cx.putImageData(d, 0, 0);
        const t = new src.constructor(cv);
        for (const k of ['flipY','colorSpace','wrapS','wrapT','magFilter','minFilter','anisotropy','encoding']) if (src[k] !== undefined) t[k] = src[k];
        t.needsUpdate = true; whiteMap = t;
      } catch (_) { whiteMap = null; }
      return whiteMap;
    }
    function whitenWalker(root) {
      root.traverse(o => {
        if (!o.isMesh || o._idWhite || /head/i.test(o.name || '') || /imperialA/.test(o.name || '')) return;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        const out = ms.map(m => {
          if (!m || !m.clone || !m.map) return m;
          const c = m.clone();
          const wm = makeWhiteMap(m.map);
          if (wm) c.map = wm; else { c.map = null; c.color && c.color.set(0xdadfe1); }
          c.needsUpdate = true;
          return c;
        });
        o.material = Array.isArray(o.material) ? out : out[0];
        o._idWhite = true;
      });
    }
    api.registerSystem({ name: 'imperialWalkerWhite', every: 1,
      update(game) {
        for (const v of game.vehicles || []) {
          if (!['picketWalker', 'bastionWalker'].includes(v.kind)) continue;
          const root = v.g || v.mesh || v.group || v.obj;
          if (root && root.traverse) { try { whitenWalker(root); } catch (_) {} }
        }
      } });
    if (typeof document !== 'undefined' && document.head) {
      const st = document.createElement('style');
      st.textContent = 'img[src*="Walker-iso"]{filter:grayscale(1) brightness(2.15) contrast(.8)!important}';
      document.head.appendChild(st);
    }
  } catch (error) { api.warn('Imperial white walkers: ' + error); }

  // Darth Vader: a 25% chance to deflect a hit. The damage from that hit is given back on the next step.
  try {
    const DEFLECT_CHANCE = 0.25;
    api.registerSystem({name:'imperialVaderDeflect', update(game) {
      for (const unit of game?.units || []) {
        if (unit?._idKind !== 'vader') continue;
        if (unit._idRestore != null) {
          if (unit.hp > 0 && !unit.dead && unit.hp < unit._idRestore) {
            unit.hp = Math.min(unit.maxHp || unit._idRestore, unit._idRestore);
            try { api.playSound('imperial_dominion_saber_deflect_'+(Math.random()<.5?0:1),{vol:.9,x:unit.pos?.x,z:unit.pos?.z}); } catch (_) {}
          }
          unit._idRestore = null;
        }
        unit._idPrevHp = unit.hp;
      }
    }});
    api.on('unitHit', (...args) => {
      const unit = args[0];
      if (unit?._idKind !== 'vader' || unit.dead || unit.downed || !Number.isFinite(unit._idPrevHp)) return;
      if (Math.random() < DEFLECT_CHANCE) unit._idRestore = Math.max(unit._idRestore ?? 0, unit._idPrevHp);
    });
  } catch (error) { api.warn('Vader deflect: '+error); }

  // Single-player, noncombat assistance prototypes.
  try {
    const tiers = {
      forces1:{name:'Imperial Forces I',count:8,cost:1000,kind:'trooper',note:'8 stormtroopers defend your base'},
      forces2:{name:'Imperial Forces II',count:16,cost:3000,kind:'trooper',note:'16 stormtroopers defend your base'},
      advisor:{name:'Sith Advisor',count:3,cost:8000,kind:'advisor',hero:true,note:'Sith advisor with a red saber and 2 death troopers'},
      vader:{name:'Darth Vader',count:5,cost:10000,kind:'vader',hero:true,endgame:true,note:'Darth Vader and 4 death troopers · endgame'},
      // Trade Federation: battle droids only.
      tfForces1:{faction:'trade',name:'Droid Forces I',count:8,cost:1000,kind:'b1',note:'8 B1 battle droids defend your base'},
      tfForces2:{faction:'trade',name:'Droid Forces II',count:16,cost:3000,kind:'b1',note:'16 B1 battle droids defend your base'},
      tfForces3:{faction:'trade',name:'Droid Forces III',count:11,cost:8000,kind:'b1',sbd:3,note:'8 B1 battle droids and 3 super battle droids'},
      tfForces4:{faction:'trade',name:'Droid Forces IV',count:24,cost:10000,kind:'b1',sbd:8,endgame:true,note:'16 B1 battle droids and 8 super battle droids (B2) · endgame'},
      // Rebel Alliance: four tiers; the top two bring a Jedi.
      rbForces1:{faction:'rebel',name:'Rebel Forces I',count:8,cost:1000,kind:'rebel',note:'8 Rebel troopers defend your base'},
      rbForces2:{faction:'rebel',name:'Rebel Forces II',count:16,cost:3000,kind:'rebel',note:'16 Rebel troopers defend your base'},
      rbForces3:{faction:'rebel',name:'Rebel Forces III',count:4,cost:8000,kind:'rebel',lead:['jediMaster','jediKnight'],note:'A Jedi Master (blue lightsaber), a Jedi Knight (green lightsaber) and 2 Rebel troopers'},
      rbForces4:{faction:'rebel',name:'Rebel Forces IV',count:7,cost:10000,kind:'rebel',lead:['jediElder','jediMaster','jediKnight'],endgame:true,note:'A small Jedi Elder (green lightsaber), the Master, the Knight and 4 Rebel troopers · endgame'}
    };
    function memberKind(tier,i){
      if(tier.faction==='trade')return i>=tier.count-(tier.sbd||0)?'sbd':'b1';
      if(tier.faction==='rebel')return tier.lead&&i<tier.lead.length?tier.lead[i]:'rebel';
      return tier.hero&&i===0?tier.kind:tier.hero?'death':'trooper';
    }
    const REBEL_FIRST=['J','K','L','M','R','T','W','A','D','H','N','P'];
    const REBEL_LAST=['Calder','Voss','Tarn','Meris','Okoro','Brandt','Halloran','Quill','Sabo','Dray','Venn','Marlow','Ashby','Corso','Idris','Lund'];
    const rebelName=()=>REBEL_FIRST[Math.floor(Math.random()*REBEL_FIRST.length)]+'. '+REBEL_LAST[Math.floor(Math.random()*REBEL_LAST.length)];
    // Tuning: hp is a multiple of your first Dropnaut's maximum health. voice m4 is the Drop Leader's four original lines.
    const roles = {
      trooper:{weapon:'carbine',hp:1,voices:['m1','m2','m3'],hold:true},
      death:{weapon:'lmg',hp:1.5,armour:3,voices:['m4'],hold:true},
      advisor:{weapon:'imperial.dominion:redSaber',fallback:'hBlade',hp:2,voices:['m3'],hold:false},
      vader:{weapon:'imperial.dominion:redSaber',fallback:'hBlade',hp:3,voices:['m4'],hold:false},
      b1:{weapon:'carbine',hp:1,voices:['m1','m2','m3'],hold:true},
      sbd:{weapon:'lmg',hp:1.5,armour:3,voices:['m4'],hold:true},
      rebel:{weapon:'carbine',hp:1,voices:['m1','m2','m3'],hold:true},
      jediKnight:{weapon:'imperial.dominion:greenSaber',fallback:'hBlade',hp:2,voices:['m3'],hold:false},
      jediMaster:{weapon:'imperial.dominion:blueSaber',fallback:'hBlade',hp:2.5,voices:['m4'],hold:false},
      jediElder:{weapon:'imperial.dominion:greenSaber',fallback:'hBlade',hp:3,voices:['m4'],hold:false}
    };
    const duration=15*60;
    let currentGame=null, activeSite=null, groups=[];
        const supportLooks = new WeakMap();
    function clearSupportLook(unit) {
      const state = supportLooks.get(unit);
      if (!state) return;
      state.group.parent?.remove(state.group);
      for (const [,lg] of state.legGroups||[]) lg.parent?.remove(lg);
      if(state.scaled&&state.root?.scale)state.root.scale.multiplyScalar(1/state.scaled);
      for (const [mesh, material] of state.originals) mesh.material = material;
      for (const material of state.materials) material.dispose?.();
      for (const geometry of state.geometries) geometry.dispose?.();
      supportLooks.delete(unit);
    }
    const LOOKS={
      trooper:{base:14278111,parts:[
       ['o',0,0.73,-0.008,0.176,0.139,0.177,15067368],
       ['o',0,0.614,0.049,0.145,0.132,0.139,15067368],
       ['b',0,0.747,0.128,0.321,0.034,0.105,1514530],
       ['b',0,0.773,0.127,0.328,0.031,0.115,16053746],
       ['b',-0.076,0.711,0.164,0.137,0.047,0.052,1055006,[0,-0.2,-0.19]],
       ['o',-0.116,0.611,0.083,0.053,0.069,0.074,11450559],
       ['o',-0.12,0.625,0.105,0.045,0.056,0.064,15067368],
       ['c',-0.165,0.667,-0.005,0.042,0.044,0.042,11450559],
       ['b',-0.172,0.65,-0.006,0.025,0.065,0.092,6714495],
       ['o',-0.073,0.553,0.135,0.041,0.036,0.043,7898510],
       ['o',-0.073,0.554,0.161,0.024,0.023,0.027,1514530],
       ['b',-0.103,0.65,0.132,0.009,0.031,0.018,6714495,[0,0,-0.42]],
       ['b',-0.115,0.643,0.124,0.009,0.031,0.018,6714495,[0,0,-0.42]],
       ['b',0.076,0.711,0.164,0.137,0.047,0.052,1055006,[0,0.2,0.19]],
       ['o',0.116,0.611,0.083,0.053,0.069,0.074,11450559],
       ['o',0.12,0.625,0.105,0.045,0.056,0.064,15067368],
       ['c',0.165,0.667,-0.005,0.042,0.044,0.042,11450559],
       ['b',0.172,0.65,-0.006,0.025,0.065,0.092,6714495],
       ['o',0.073,0.553,0.135,0.041,0.036,0.043,7898510],
       ['o',0.073,0.554,0.161,0.024,0.023,0.027,1514530],
       ['b',0.103,0.65,0.132,0.009,0.031,0.018,6714495,[0,0,0.42]],
       ['b',0.115,0.643,0.124,0.009,0.031,0.018,6714495,[0,0,0.42]],
       ['o',0,0.656,0.154,0.043,0.067,0.055,15067368],
       ['b',0,0.583,0.161,0.086,0.026,0.036,1514530],
       ['b',-0.022,0.584,0.182,0.008,0.017,0.012,11450559],
       ['b',0,0.584,0.182,0.008,0.017,0.012,11450559],
       ['b',0.022,0.584,0.182,0.008,0.017,0.012,11450559],
       ['b',0,0.655,-0.151,0.207,0.025,0.055,11450559],
       ['b',-0.087,0.726,-0.162,0.049,0.041,0.022,6714495],
       ['b',0.087,0.726,-0.162,0.049,0.041,0.022,6714495],
       ['o',0,0.25,0,0.255,0.292,0.145,2436147],
       ['b',0,0.337,0.035,0.49,0.265,0.245,15067368],
       ['b',0,0.345,0.19,0.478,0.235,0.058,15067368],
       ['b',0,0.486,0.026,0.405,0.075,0.22,15067368],
       ['b',0,0.202,0.032,0.448,0.022,0.225,11450559],
       ['b',-0.157,0.473,0.092,0.09,0.044,0.076,15067368,[0,0,0.12]],
       ['o',-0.295,0.407,0,0.127,0.068,0.143,15067368],
       ['o',-0.302,0.344,0,0.105,0.029,0.122,11450559],
       ['b',0.157,0.473,0.092,0.09,0.044,0.076,15067368,[0,0,-0.12]],
       ['o',0.295,0.407,0,0.127,0.068,0.143,15067368],
       ['o',0.302,0.344,0,0.105,0.029,0.122,11450559],
       ['b',0,0.13,0.121,0.34,0.18,0.055,11450559],
       ['b',-0.12,0.13,0.151,0.045,0.154,0.035,15067368],
       ['b',-0.06,0.13,0.151,0.045,0.154,0.035,15067368],
       ['b',0,0.13,0.151,0.045,0.154,0.035,15067368],
       ['b',0.06,0.13,0.151,0.045,0.154,0.035,15067368],
       ['b',0.12,0.13,0.151,0.045,0.154,0.035,15067368],
       ['b',0,0.13,0.172,0.073,0.115,0.032,15067368],
       ['b',0.009,0.167,0.192,0.012,0.009,0.011,6714495],
       ['b',0.009,0.139,0.192,0.012,0.009,0.011,6714495],
       ['b',0.009,0.111,0.192,0.012,0.009,0.011,6714495],
       ['b',0,0.017,0,0.405,0.076,0.253,15067368],
       ['b',-0.158,0.017,0.128,0.066,0.088,0.041,16053746],
       ['b',-0.079,0.017,0.128,0.066,0.088,0.041,16053746],
       ['b',0,0.017,0.128,0.066,0.088,0.041,11450559],
       ['b',0.079,0.017,0.128,0.066,0.088,0.041,16053746],
       ['b',0.158,0.017,0.128,0.066,0.088,0.041,16053746],
       ['o',0,-0.062,0.015,0.179,0.127,0.132,15067368],
       ['b',0,0.262,-0.126,0.324,0.365,0.076,15067368],
       ['b',0,0.3,-0.17,0.222,0.229,0.054,11450559],
       ['b',0,0.3,-0.2,0.199,0.202,0.045,15067368],
       ['b',0,0.358,-0.226,0.13,0.009,0.018,6714495],
       ['b',0,0.313,-0.226,0.13,0.009,0.018,6714495],
       ['b',0,0.268,-0.226,0.13,0.009,0.018,6714495],
       ['c',0,0.065,-0.16,0.056,0.31,0.056,15067368,[0,0,1.5708]]
      ]},
      death:{base:2303789,parts:[
       ['o',0,0.73,-0.008,0.176,0.139,0.177,2303789],
       ['o',0,0.614,0.049,0.145,0.132,0.139,2303789],
       ['b',0,0.747,0.128,0.321,0.034,0.105,856083],
       ['b',0,0.773,0.127,0.328,0.031,0.115,2303789],
       ['b',-0.076,0.711,0.164,0.137,0.047,0.052,856083,[0,-0.2,-0.19]],
       ['o',-0.116,0.611,0.083,0.053,0.069,0.074,3949644],
       ['o',-0.12,0.625,0.105,0.045,0.056,0.064,2303789],
       ['c',-0.165,0.667,-0.005,0.042,0.044,0.042,3949644],
       ['b',-0.172,0.65,-0.006,0.025,0.065,0.092,2764855],
       ['o',-0.073,0.553,0.135,0.041,0.036,0.043,3949644],
       ['o',-0.073,0.554,0.161,0.024,0.023,0.027,856083],
       ['b',-0.103,0.65,0.132,0.009,0.031,0.018,2764855,[0,0,-0.42]],
       ['b',-0.115,0.643,0.124,0.009,0.031,0.018,2764855,[0,0,-0.42]],
       ['b',0.076,0.711,0.164,0.137,0.047,0.052,856083,[0,0.2,0.19]],
       ['o',0.116,0.611,0.083,0.053,0.069,0.074,3949644],
       ['o',0.12,0.625,0.105,0.045,0.056,0.064,2303789],
       ['c',0.165,0.667,-0.005,0.042,0.044,0.042,3949644],
       ['b',0.172,0.65,-0.006,0.025,0.065,0.092,2764855],
       ['o',0.073,0.553,0.135,0.041,0.036,0.043,3949644],
       ['o',0.073,0.554,0.161,0.024,0.023,0.027,856083],
       ['b',0.103,0.65,0.132,0.009,0.031,0.018,2764855,[0,0,0.42]],
       ['b',0.115,0.643,0.124,0.009,0.031,0.018,2764855,[0,0,0.42]],
       ['o',0,0.656,0.154,0.043,0.067,0.055,2303789],
       ['b',0,0.583,0.161,0.086,0.026,0.036,856083],
       ['b',-0.022,0.584,0.182,0.008,0.017,0.012,3949644],
       ['b',0,0.584,0.182,0.008,0.017,0.012,3949644],
       ['b',0.022,0.584,0.182,0.008,0.017,0.012,3949644],
       ['b',0,0.655,-0.151,0.207,0.025,0.055,3949644],
       ['b',-0.087,0.726,-0.162,0.049,0.041,0.022,2764855],
       ['b',0.087,0.726,-0.162,0.049,0.041,0.022,2764855],
       ['o',0,0.25,0,0.255,0.292,0.145,856083],
       ['b',0,0.337,0.035,0.49,0.265,0.245,2303789],
       ['b',0,0.345,0.19,0.478,0.235,0.058,2303789],
       ['b',0,0.486,0.026,0.405,0.075,0.22,2303789],
       ['b',0,0.202,0.032,0.448,0.022,0.225,3949644],
       ['b',-0.157,0.473,0.092,0.09,0.044,0.076,2303789,[0,0,0.12]],
       ['o',-0.295,0.407,0,0.127,0.068,0.143,2303789],
       ['o',-0.302,0.344,0,0.105,0.029,0.122,3949644],
       ['b',0.157,0.473,0.092,0.09,0.044,0.076,2303789,[0,0,-0.12]],
       ['o',0.295,0.407,0,0.127,0.068,0.143,2303789],
       ['o',0.302,0.344,0,0.105,0.029,0.122,3949644],
       ['b',0,0.13,0.121,0.34,0.18,0.055,3949644],
       ['b',-0.12,0.13,0.151,0.045,0.154,0.035,2303789],
       ['b',-0.06,0.13,0.151,0.045,0.154,0.035,2303789],
       ['b',0,0.13,0.151,0.045,0.154,0.035,2303789],
       ['b',0.06,0.13,0.151,0.045,0.154,0.035,2303789],
       ['b',0.12,0.13,0.151,0.045,0.154,0.035,2303789],
       ['b',0,0.13,0.172,0.073,0.115,0.032,2303789],
       ['b',0.009,0.167,0.192,0.012,0.009,0.011,2764855],
       ['b',0.009,0.139,0.192,0.012,0.009,0.011,2764855],
       ['b',0.009,0.111,0.192,0.012,0.009,0.011,2764855],
       ['b',0,0.017,0,0.405,0.076,0.253,2303789],
       ['b',-0.158,0.017,0.128,0.066,0.088,0.041,2303789],
       ['b',-0.079,0.017,0.128,0.066,0.088,0.041,2303789],
       ['b',0,0.017,0.128,0.066,0.088,0.041,3949644],
       ['b',0.079,0.017,0.128,0.066,0.088,0.041,2303789],
       ['b',0.158,0.017,0.128,0.066,0.088,0.041,2303789],
       ['o',0,-0.062,0.015,0.179,0.127,0.132,2303789],
       ['b',0,0.262,-0.126,0.324,0.365,0.076,2303789],
       ['b',0,0.3,-0.17,0.222,0.229,0.054,3949644],
       ['b',0,0.3,-0.2,0.199,0.202,0.045,2303789],
       ['b',0,0.358,-0.226,0.13,0.009,0.018,2764855],
       ['b',0,0.313,-0.226,0.13,0.009,0.018,2764855],
       ['b',0,0.268,-0.226,0.13,0.009,0.018,2764855],
       ['c',0,0.065,-0.16,0.056,0.31,0.056,2303789,[0,0,1.5708]],
       ['b',0,0.74,0.2,0.2,0.016,0.02,6794624],
       ['b',0,0.79,0.01,0.04,0.05,0.3,1777444],
       ['b',-0.11,0.045,0.12,0.06,0.07,0.05,2764855],
       ['b',0.11,0.045,0.12,0.06,0.07,0.05,2764855],
       ['b',-0.2,0.28,0.14,0.02,0.1,0.03,6794624],
       ['b',0.2,0.28,0.14,0.02,0.1,0.03,6794624]
      ]},
      vader:{base:1382171,parts:[
       ['o',0,0.735,-0.01,0.2,0.2,0.2,1382171],
       ['o',0,0.6,-0.01,0.255,0.055,0.245,1382171],
       ['o',0,0.56,0,0.19,0.07,0.18,2369582],
       ['b',0,0.665,0.17,0.17,0.2,0.07,2369582,[-0.12,0,0]],
       ['b',0,0.745,0.2,0.2,0.03,0.06,1382171],
       ['o',-0.062,0.7,0.2,0.045,0.034,0.02,658189,[0,0,-0.3]],
       ['o',0.062,0.7,0.2,0.045,0.034,0.02,658189,[0,0,0.3]],
       ['o',-0.062,0.7,0.213,0.02,0.014,0.01,8003362],
       ['o',0.062,0.7,0.213,0.02,0.014,0.01,8003362],
       ['b',0,0.655,0.215,0.03,0.075,0.04,3817286,[-0.25,0,0]],
       ['b',-0.095,0.62,0.18,0.03,0.11,0.04,1382171,[0,0.45,0]],
       ['b',0.095,0.62,0.18,0.03,0.11,0.04,1382171,[0,-0.45,0]],
       ['b',0,0.585,0.215,0.1,0.07,0.03,723982],
       ['b',-0.03,0.585,0.232,0.012,0.055,0.012,10134443],
       ['b',0,0.585,0.232,0.012,0.055,0.012,10134443],
       ['b',0.03,0.585,0.232,0.012,0.055,0.012,10134443],
       ['b',0,0.52,0.2,0.07,0.04,0.05,2369582],
       ['b',-0.2,0.67,0,0.04,0.12,0.14,3817286],
       ['b',0.2,0.67,0,0.04,0.12,0.14,3817286],
       ['b',0,0.27,0.15,0.22,0.22,0.07,2369582],
       ['b',0,0.3,0.19,0.17,0.1,0.012,855568],
       ['b',-0.055,0.3,0.2,0.022,0.022,0.012,11745840],
       ['b',-0.02,0.3,0.2,0.022,0.022,0.012,3832784],
       ['b',0.015,0.3,0.2,0.022,0.022,0.012,13685976],
       ['b',0.05,0.3,0.2,0.022,0.022,0.012,11745840],
       ['b',-0.05,0.23,0.2,0.03,0.03,0.012,3832784],
       ['b',0,0.23,0.2,0.03,0.03,0.012,11745840],
       ['b',0.05,0.23,0.2,0.03,0.03,0.012,13685976],
       ['b',0,0.4,0.12,0.2,0.05,0.1,1382171],
       ['b',0,0.035,0,0.31,0.05,0.23,1382171],
       ['b',0,0.035,0.12,0.08,0.045,0.03,10134443],
       ['b',0,0.035,0.14,0.04,0.025,0.015,1382171],
       ['b',0,-0.07,0.11,0.17,0.16,0.05,2369582],
       ['b',-0.1,-0.02,0.1,0.05,0.06,0.05,3817286],
       ['b',0.1,-0.02,0.1,0.05,0.06,0.05,3817286],
       ['o',-0.3,0.405,0,0.15,0.07,0.16,2369582],
       ['o',0.3,0.405,0,0.15,0.07,0.16,2369582],
       ['o',-0.31,0.45,0,0.11,0.04,0.12,3817286],
       ['o',0.31,0.45,0,0.11,0.04,0.12,3817286],
       ['b',0,0.27,-0.2,0.3,0.4,0.17,1382171],
       ['b',0,0.28,-0.29,0.22,0.28,0.05,2369582],
       ['b',0,0.36,-0.215,0.44,0.19,0.05,1382171],
       ['b',0,0.18,-0.227,0.48,0.19,0.05,1382171],
       ['b',0,0,-0.239,0.52,0.19,0.05,1382171],
       ['b',0,-0.18,-0.251,0.56,0.19,0.05,1382171],
       ['b',0,-0.36,-0.263,0.6,0.19,0.05,1382171],
       ['b',0,-0.54,-0.275,0.64,0.19,0.05,1382171],
       ['b',0,-0.72,-0.287,0.68,0.19,0.05,1382171]
      ]},
      // Original Jedi: a tan-and-brown knight, and a short white-bearded master in a hooded grey robe.
      jediKnight:{base:7032888,parts:[
       ['o',0,0.62,0.03,0.14,0.152,0.152,14266508],
       ['o',0,0.69,-0.035,0.135,0.085,0.14,5913892],
       ['b',-0.05,0.645,0.178,0.035,0.03,0.02,2826522],
       ['b',0.05,0.645,0.178,0.035,0.03,0.02,2826522],
       ['b',0,0.545,0,0.19,0.054,0.19,14266508],
       ['b',0,0.34,0.16,0.2,0.3,0.03,14207392],
       ['b',0,0.17,0.0,0.56,0.05,0.31,3877404],
       ['b',0,0.17,0.16,0.07,0.05,0.02,11773295],
       ['o',-0.3,0.47,0,0.14,0.09,0.16,7032888],
       ['o',0.3,0.47,0,0.14,0.09,0.16,7032888],
       ['b',0,-0.06,-0.02,0.56,0.42,0.33,7032888],
       ['b',0,0.33,-0.19,0.5,0.4,0.1,5257247]
      ]},
      jediMaster:{base:12100730,parts:[
       ['o',0,0.62,0.03,0.14,0.152,0.152,14266508],
       ['o',0,0.7,-0.035,0.135,0.085,0.14,14211280],
       ['o',0,0.575,0.125,0.1,0.09,0.07,15658734],
       ['b',-0.05,0.645,0.178,0.035,0.03,0.02,2826522],
       ['b',0.05,0.645,0.178,0.035,0.03,0.02,2826522],
       ['b',0,0.545,0,0.19,0.054,0.19,14266508],
       ['b',0,0.34,0.16,0.2,0.3,0.03,15129792],
       ['b',0,0.17,0.0,0.56,0.05,0.31,5917238],
       ['o',-0.3,0.47,0,0.14,0.09,0.16,12100730],
       ['o',0.3,0.47,0,0.14,0.09,0.16,12100730],
       ['b',0,-0.06,-0.02,0.56,0.42,0.33,12100730],
       ['b',0,0.33,-0.19,0.5,0.4,0.1,9074256]
      ]},
      jediElder:{base:8219218,scale:.58,parts:[
       ['o',0,0.62,0.03,0.15,0.16,0.155,7315288],
       ['o',-0.15,0.65,0.0,0.05,0.04,0.045,7315288],
       ['o',0.15,0.65,0.0,0.05,0.04,0.045,7315288],
       ['b',-0.055,0.645,0.182,0.04,0.034,0.02,2826522],
       ['b',0.055,0.645,0.182,0.04,0.034,0.02,2826522],
       ['b',0,0.545,0,0.19,0.054,0.19,7315288],
       ['b',0,0.34,0.16,0.2,0.3,0.03,11049080],
       ['b',0,0.17,0.0,0.56,0.05,0.31,4930860],
       ['o',-0.3,0.47,0,0.14,0.09,0.16,8219218],
       ['o',0.3,0.47,0,0.14,0.09,0.16,8219218],
       ['b',0,-0.06,-0.02,0.56,0.42,0.33,8219218]
      ]},
      b1:{"base":13152376,"hide":true,"parts":[["o",0,0.675,-0.02,0.07,0.085,0.075,13152376],["b",0,0.655,0.085,0.075,0.075,0.2,13152376,[0.28,0,0]],["b",0,0.665,0.16,0.05,0.045,0.09,14469262,[0.28,0,0]],["b",0,0.65,0.225,0.03,0.03,0.04,2761752,[0.28,0,0]],["o",-0.062,0.69,0.045,0.028,0.04,0.03,2761752],["o",0.062,0.69,0.045,0.028,0.04,0.03,2761752],["o",-0.07,0.69,0.062,0.016,0.024,0.016,13920284],["o",0.07,0.69,0.062,0.016,0.024,0.016,13920284],["b",0,0.58,-0.02,0.05,0.1,0.05,6180402],["b",0,0.72,-0.09,0.04,0.18,0.025,13152376,[-0.5,0,0]],["b",0,0.31,0.01,0.24,0.27,0.12,13152376],["b",0,0.36,0.075,0.2,0.07,0.04,14469262],["b",0,0.31,0.055,0.1,0.22,0.05,6180402],["b",0,0.27,0.07,0.2,0.02,0.05,2761752],["b",0,0.33,0.07,0.2,0.02,0.05,2761752],["b",0,0.18,0.01,0.3,0.06,0.13,6180402],["b",0,0.36,-0.15,0.26,0.3,0.1,13152376],["b",0,0.38,-0.21,0.2,0.2,0.05,6180402],["c",0.1,0.52,-0.17,0.02,0.34,0.02,2761752,[0,0,0]],["o",-0.17,0.43,0,0.05,0.05,0.05,6180402],["o",0.17,0.43,0,0.05,0.05,0.05,6180402],["b",0,-0.02,0,0.3,0.1,0.16,6180402]],"legs":[["b",0,-0.24,0.01,0.05,0.26,0.06,13152376],["o",0,-0.42,0.03,0.045,0.045,0.045,6180402],["b",0,-0.12,0.05,0.05,0.07,0.04,14469262],["b",0,-0.74,0.06,0.06,0.1,0.14,13152376],["b",0,-0.79,0.06,0.07,0.03,0.15,6180402]]},
      sbd:{"base":3093562,"hide":true,"parts":[["o",0,0.69,0,0.075,0.07,0.08,5133404],["b",0,0.69,0.065,0.1,0.03,0.05,3093562],["b",0,0.69,0.092,0.07,0.012,0.012,13072930],["b",0,0.62,-0.01,0.16,0.06,0.1,5133404],["b",0,0.6,-0.01,0.07,0.05,0.06,6180402],["b",0,0.32,0.02,0.56,0.36,0.3,5133404],["b",0,0.4,0.18,0.42,0.1,0.06,9081499],["b",0,0.28,0.19,0.2,0.2,0.04,3093562],["b",0,0.2,0.215,0.1,0.03,0.02,13072930],["o",-0.34,0.46,0,0.13,0.12,0.13,5133404],["o",0.34,0.46,0,0.13,0.12,0.13,5133404],["b",-0.34,0.55,0,0.12,0.03,0.14,13072930],["b",0.34,0.55,0,0.12,0.03,0.14,13072930],["b",0,0.12,0,0.5,0.1,0.26,3093562],["b",0,0.33,-0.2,0.4,0.3,0.14,3093562],["c",-0.12,0.4,-0.3,0.045,0.4,0.045,9081499],["c",0.12,0.4,-0.3,0.045,0.4,0.045,9081499],["b",-0.37,0.1,0.16,0.1,0.1,0.34,3093562],["b",0.37,0.1,0.16,0.1,0.1,0.34,3093562],["b",-0.37,0.1,0.35,0.05,0.05,0.1,9081499],["b",0.37,0.1,0.35,0.05,0.05,0.1,9081499]],"legs":[["b",0,-0.26,0.01,0.12,0.3,0.12,5133404],["o",0,-0.42,0.03,0.08,0.08,0.08,3093562],["b",0,-0.1,0.07,0.1,0.08,0.05,9081499],["b",0,-0.74,0.06,0.13,0.1,0.2,5133404],["b",0,-0.79,0.06,0.14,0.04,0.22,3093562]],"scale":1.12},
      rebel:{"base":5991226,"hide":true,"parts":[["o",0,0.755,-0.008,0.165,0.1,0.17,4609069],["b",0,0.705,0.01,0.37,0.03,0.3,4609069],["o",0,0.71,0.01,0.2,0.04,0.2,5991226],["b",-0.12,0.64,0.05,0.02,0.14,0.02,4076070],["b",0.12,0.64,0.05,0.02,0.14,0.02,4076070],["b",0,0.61,0.1,0.2,0.03,0.04,11049580],["b",0,0.735,0.15,0.19,0.03,0.05,2239010],["o",0,0.62,0.03,0.13,0.14,0.14,13088648],["b",0,0.64,0.125,0.2,0.025,0.025,2826522],["b",0,0.545,0,0.18,0.05,0.18,11049580],["b",0,0.33,0.025,0.5,0.3,0.26,13088648],["b",0,0.19,0.025,0.5,0.04,0.27,11049580],["b",-0.2,0.33,0.025,0.07,0.3,0.27,5991226],["b",0.2,0.33,0.025,0.07,0.3,0.27,5991226],["b",0,0.15,0.025,0.55,0.045,0.28,4076070],["b",0,0.15,0.16,0.06,0.05,0.03,11773295],["b",-0.2,0.13,0.14,0.1,0.13,0.07,5913892],["b",0.2,0.13,0.14,0.1,0.13,0.07,5913892],["b",0.05,0.34,0.168,0.05,0.5,0.02,5913892,[0,0,0.7]],["b",0.05,0.4,0.17,0.12,0.12,0.02,8026728],["o",0.05,0.4,0.18,0.04,0.04,0.01,9211000],["b",0,0.33,-0.18,0.32,0.34,0.12,4609069],["b",0,0.18,-0.18,0.34,0.06,0.13,5913892],["b",-0.12,0.33,-0.06,0.03,0.36,0.02,4076070],["b",0.12,0.33,-0.06,0.03,0.36,0.02,4076070]],"legs":[["b",0,-0.2,0.01,0.1,0.3,0.12,5991226],["b",0,-0.05,0.012,0.11,0.12,0.13,4609069],["b",0.03,-0.22,0.08,0.07,0.1,0.04,5913892],["b",0,-0.46,0.02,0.1,0.18,0.11,5991226],["b",0,-0.68,0.03,0.115,0.22,0.13,2826522],["b",0,-0.78,0.06,0.12,0.04,0.17,2826522]]},
      rebelLeader:{"base":3815994,"hide":true,"parts":[["o",0,0.755,-0.008,0.165,0.1,0.17,3815994],["b",0,0.705,0.01,0.37,0.03,0.3,3815994],["o",0,0.71,0.01,0.2,0.04,0.2,3815994],["b",-0.12,0.64,0.05,0.02,0.14,0.02,3815994],["b",0.12,0.64,0.05,0.02,0.14,0.02,3815994],["b",0,0.61,0.1,0.2,0.03,0.04,11049580],["b",0,0.735,0.15,0.19,0.03,0.05,2239010],["o",0,0.62,0.03,0.13,0.14,0.14,13088648],["b",0,0.64,0.125,0.2,0.025,0.025,2826522],["b",0,0.545,0,0.18,0.05,0.18,11049580],["b",0,0.33,0.025,0.5,0.3,0.26,13088648],["b",0,0.19,0.025,0.5,0.04,0.27,11049580],["b",-0.2,0.33,0.025,0.07,0.3,0.27,3815994],["b",0.2,0.33,0.025,0.07,0.3,0.27,3815994],["b",0,0.15,0.025,0.55,0.045,0.28,3815994],["b",0,0.15,0.16,0.06,0.05,0.03,3815994],["b",-0.2,0.13,0.14,0.1,0.13,0.07,3815994],["b",0.2,0.13,0.14,0.1,0.13,0.07,3815994],["b",0.05,0.34,0.168,0.05,0.5,0.02,3815994,[0,0,0.7]],["b",0.05,0.4,0.17,0.12,0.12,0.02,3815994],["o",0.05,0.4,0.18,0.04,0.04,0.01,3815994],["b",0,0.33,-0.18,0.32,0.34,0.12,3815994],["b",0,0.18,-0.18,0.34,0.06,0.13,3815994],["b",-0.12,0.33,-0.06,0.03,0.36,0.02,3815994],["b",0.12,0.33,-0.06,0.03,0.36,0.02,3815994]],"legs":[["b",0,-0.2,0.01,0.1,0.3,0.12,3815994],["b",0,-0.05,0.012,0.11,0.12,0.13,3815994],["b",0.03,-0.22,0.08,0.07,0.1,0.04,3815994],["b",0,-0.46,0.02,0.1,0.18,0.11,3815994],["b",0,-0.68,0.03,0.115,0.22,0.13,2826522],["b",0,-0.78,0.06,0.12,0.04,0.17,2826522]]},
      advisor:{base:3805720,parts:[
       ['o',0,0.725,-0.015,0.235,0.245,0.235,9118768],
       ['o',0,0.66,-0.07,0.2,0.2,0.17,5903904],
       ['o',0,0.665,0.13,0.15,0.16,0.11,789261],
       ['b',0,0.675,0.215,0.1,0.14,0.03,3816772,[-0.1,0,0]],
       ['b',0,0.705,0.236,0.095,0.017,0.012,14693679],
       ['b',0,0.66,0.234,0.014,0.07,0.012,5922663],
       ['b',0,0.612,0.232,0.06,0.025,0.012,1908772],
       ['o',0,0.585,0,0.26,0.1,0.245,5903904],
       ['o',-0.29,0.47,0,0.12,0.07,0.14,9118768],
       ['o',0.29,0.47,0,0.12,0.07,0.14,9118768],
       ['b',-0.34,0.27,0.03,0.08,0.3,0.1,9118768,[0,0,0.12]],
       ['b',0.34,0.27,0.03,0.08,0.3,0.1,9118768,[0,0,-0.12]],
       ['b',0,0.27,0.17,0.25,0.3,0.06,9118768],
       ['b',0,0.3,0.205,0.05,0.34,0.012,1447707,[0,0,0.5]],
       ['b',0,0.035,0.03,0.31,0.07,0.24,1447707],
       ['b',0,0.035,0.15,0.07,0.05,0.03,9211797],
       ['b',0,-0.2,0.19,0.22,0.5,0.03,5903904],
       ['b',0,0.27,-0.19,0.3,0.4,0.17,9118768],
       ['b',0,0.35,-0.2,0.44,0.2,0.055,9118768],
       ['b',0,0.17,-0.212,0.49,0.2,0.055,5903904],
       ['b',0,-0.01,-0.224,0.54,0.2,0.055,9118768],
       ['b',0,-0.19,-0.236,0.59,0.2,0.055,5903904],
       ['b',0,-0.37,-0.248,0.64,0.2,0.055,9118768],
       ['b',0,-0.55,-0.26,0.69,0.2,0.055,5903904],
       ['b',0,-0.73,-0.272,0.74,0.2,0.055,9118768]
      ]}
    };
    function applySupportLook(unit,kind) {
      const body = unit.body, upper = body?.upper;
      if (!upper?.constructor || !body?.g) return;
      const prior = supportLooks.get(unit);
      if (prior?.group.parent === upper) return true;
      if (prior) clearSupportLook(unit);
      let sample;
      upper.traverse(o => {
        if (!sample && o.isMesh && o.geometry?.attributes?.position && o.material?.clone) sample = o;
      });
      if (!sample) return;
      const group = new upper.constructor(), originals = [], materials = [], geometries = [];
      const palette = {};
      function material(hex) {
        if (!palette[hex]) {
          const m = sample.material.clone();
          m.color?.setHex(hex);
          m.map = null;
          m.vertexColors = false;
          m.needsUpdate = true;
          palette[hex] = m;
          materials.push(m);
        }
        return palette[hex];
      }
      let target = group;
      function shape(points, indices, hex) {
        const geo = sample.geometry.clone();
        for (const key of Object.keys(geo.attributes)) geo.deleteAttribute(key);
        geo.setIndex(null);
        const Position = sample.geometry.attributes.position.constructor;
        const vertices = [];
        for (const i of indices) vertices.push(...points[i]);
        geo.setAttribute('position', new Position(new Float32Array(vertices), 3));
        geo.computeVertexNormals();
        geo.computeBoundingSphere();
        const mesh = new sample.constructor(geo, material(hex));
        geometries.push(geo);
        target.add(mesh);
        return mesh;
      }
      function turn(v,r) {
        if (!r) return v;
        let [x,y,z]=v;
        const [rx,ry,rz]=r;
        let c=Math.cos(rx),s=Math.sin(rx);[y,z]=[y*c-z*s,y*s+z*c];
        c=Math.cos(ry);s=Math.sin(ry);[x,z]=[x*c+z*s,-x*s+z*c];
        c=Math.cos(rz);s=Math.sin(rz);[x,y]=[x*c-y*s,x*s+y*c];
        return [x,y,z];
      }
      function box(x,y,z,w,h,d,hex,rot) {
        const p = [];
        for (const a of [-1,1]) for (const b of [-1,1]) for (const c of [-1,1]) {
          const q=turn([a*w/2,b*h/2,c*d/2],rot);
          p.push([x+q[0],y+q[1],z+q[2]]);
        }
        shape(p,[0,1,3,0,3,2,4,6,7,4,7,5,0,4,5,0,5,1,2,3,7,2,7,6,0,2,6,0,6,4,1,5,7,1,7,3],hex);
      }
      function oval(x,y,z,rx,ry,rz,hex,rot) {
        const p=[], ix=[], n=12, m=8;
        for(let j=0;j<=m;j++) for(let i=0;i<n;i++) {
          const v=Math.PI*j/m, a=2*Math.PI*i/n;
          const q=turn([rx*Math.sin(v)*Math.cos(a),ry*Math.cos(v),rz*Math.sin(v)*Math.sin(a)],rot);
          p.push([x+q[0],y+q[1],z+q[2]]);
        }
        for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
          const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;
          ix.push(a,b,c,b,d,c);
        }
        shape(p,ix,hex);
      }
      function cyl(x,y,z,rx,h,rz,hex,rot) {
        const n=12,p=[],ix=[];
        for(const yy of [-.5,.5]) for(let i=0;i<n;i++){
          const a=2*Math.PI*i/n,q=turn([rx*Math.cos(a),yy*h,rz*Math.sin(a)],rot);
          p.push([x+q[0],y+q[1],z+q[2]]);
        }
        const c0=turn([0,-h/2,0],rot),c1=turn([0,h/2,0],rot);
        p.push([x+c0[0],y+c0[1],z+c0[2]],[x+c1[0],y+c1[1],z+c1[2]]);
        const mid=[x,y,z];
        const tris=[];
        for(let i=0;i<n;i++){const j=(i+1)%n;tris.push([i,n+i,j],[j,n+i,n+j],[2*n,j,i],[2*n+1,n+i,n+j]);}
        for(const t of tris){
          const [A,B,Cc]=t.map(k=>p[k]);
          const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[Cc[0]-A[0],Cc[1]-A[1],Cc[2]-A[2]];
          const nx=u[1]*v[2]-u[2]*v[1],ny=u[2]*v[0]-u[0]*v[2],nz=u[0]*v[1]-u[1]*v[0];
          const cx=(A[0]+B[0]+Cc[0])/3-mid[0],cy=(A[1]+B[1]+Cc[1])/3-mid[1],cz=(A[2]+B[2]+Cc[2])/3-mid[2];
          if(nx*cx+ny*cy+nz*cz>=0) ix.push(t[0],t[1],t[2]); else ix.push(t[0],t[2],t[1]);
        }
        shape(p,ix,hex);
      }
      const look=LOOKS[kind]||LOOKS.trooper;
      const build=q=>{
        const t=q[0];
        if(t==='b')box(q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);
        else if(t==='o')oval(q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);
        else cyl(q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);
      };
      for(const q of look.parts)build(q);
      // Leg pieces belong to each leg so they swing with it.
      const legGroups=[];
      if(look.legs){
        for(const node of [body.legL,body.legR]){
          if(!node)continue;
          const lg=new upper.constructor();
          target=lg;for(const q of look.legs)build(q);target=group;
          legGroups.push([node,lg]);
        }
      }
      const skip = body.gun;
      let hidden=null;
      const hiddenMaterial=()=>hidden||(hidden=(()=>{const m=sample.material.clone();m.visible=false;m.transparent=true;m.opacity=0;m.needsUpdate=true;materials.push(m);return m;})());
      // Arms are long thin shapes with a squarish cross-section; keep those (recoloured) when a look replaces the outfit.
      function limb(o){
        try{
          const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
          const b=g.boundingBox,sc=o.scale||{x:1,y:1,z:1};
          const d=[(b.max.x-b.min.x)*sc.x,(b.max.y-b.min.y)*sc.y,(b.max.z-b.min.z)*sc.z].sort((a,c)=>c-a);
          return d[0]>.15 && d[0]>=2.2*Math.max(d[2],.001) && d[1]<=1.5*Math.max(d[2],.001);
        }catch(_){return false;}
      }
      function darken(o,isLeg) {
        if (o === skip) return;
        if (o.isMesh && o.material?.clone) {
          originals.push([o,o.material]);
          if (look.hide) o.material = (!isLeg && limb(o)) ? material(look.base) : hiddenMaterial();
          else if (look.base!=null) o.material = material(look.base);
        }
        for (const child of o.children || []) darken(child,isLeg);
      }
      if (upper) darken(upper,false);
      for (const node of [body.legL,body.legR]) if (node) darken(node,true);
      for (const [node,lg] of legGroups) node.add(lg);
      upper.add(group);
      let scaled=0;
      if(look.scale&&body.g.scale&&typeof body.g.scale.multiplyScalar==='function'){body.g.scale.multiplyScalar(look.scale);scaled=look.scale;}
      supportLooks.set(unit,{group,originals,materials,geometries,scaled,root:body.g,legGroups});
      return true;
    }


    // Trade Federation: the Drop Leader is always a super battle droid.
    api.registerSystem({name:'imperialDroidLeader',every:.5,update(game){
      for(const u of game.squad||[]){
        if(!u||typeof u!=='object')continue;
        const lead=u.role==='leader';
        const lk=FACTION==='trade'?(lead?'sbd':'b1'):FACTION==='rebel'?(lead?'rebelLeader':'rebel'):'';
        if(lk&&!u.dead&&u.body){
          if(u._idDroidLeader&&u._idDroidLeader!==lk){try{clearSupportLook(u);}catch(_){}}
          try{if(applySupportLook(u,lk))u._idDroidLeader=lk;}catch(error){api.warn('Faction leader: '+(error&&error.message||error));}
        } else if(u._idDroidLeader){u._idDroidLeader=false;try{clearSupportLook(u);}catch(_){}}
      }
    }});


    function diagnostics(game){
      const out=[];
      try{
        const names=new Set();
        for(let o=game;o&&o!==Object.prototype;o=Object.getPrototypeOf(o))
          for(const k of Object.getOwnPropertyNames(o))names.add(k);
        const re=/spawn|militia|ally|allies|friend|defend|guard|summon|reinforc|garrison|create(Unit|Soldier)|addUnit/i;
        out.push('game methods/fields: '+[...names].filter(k=>re.test(k)).sort().join(', '));
        const sample=[game.squad?.[0],...(game.units||[]).slice(0,40)].filter(Boolean);
        const seen=new Set();
        for(const u of sample){
          const sig=[u.side,u.faction,u.role,u.kind,u.mode,u.civilian].join('|');
          if(seen.has(sig))continue;seen.add(sig);
          out.push('unit '+sig+' keys: '+Object.keys(u).sort().join(', '));
          if(seen.size>=6)break;
        }
        for(const t of ['ARCHETYPES','WDEF','GUNS'])
          out.push(t+': '+Object.keys(api.getTable(t)||{}).join(', '));
        out.push('api: '+Object.keys(api).sort().join(', '));
      }catch(error){out.push('diagnostics failed: '+error);}
      return out.join('\n\n');
    }
    function spawnCode(game){
      const out=[];
      const src=(label,fn)=>{
        try{
          const t=Function.prototype.toString.call(fn);
          out.push('=== '+label+' ('+t.length+' chars)\n'+(t.length>9000?t.slice(0,9000)+'\n...[truncated]':t));
        }catch(e){out.push('=== '+label+': unavailable '+e);}
      };
      const js=(v,n=2500)=>{try{const t=JSON.stringify(v);return t&&t.length>n?t.slice(0,n)+'...[truncated]':t;}catch(e){return 'unserialisable';}};
      try{
        for(const k of ['spawnCivilian','spawnLocals','spawnEnemy','spawnVia','localsFriendly','friendlyTargets','debugReinforce','ddGuards','spawnWave','removeCivilian'])
          if(typeof game[k]==='function')src('game.'+k,game[k]);
        const names=new Set();
        for(let o=game;o&&o!==Object.prototype;o=Object.getPrototypeOf(o))
          for(const k of Object.getOwnPropertyNames(o))names.add(k);
        const re=/dmg|damage|hurt|hit|melee|blade|bullet|proj|shot|fire|kill|die|death|deflect|reflect|block|swing|strike|side|team|hostile|friend/i;
        out.push('=== game names matching combat/side: '+[...names].filter(k=>re.test(k)).sort().join(', '));
        out.push('=== globals: '+Object.keys(globalThis).filter(k=>/^__/.test(k)).join(', '));
        out.push('=== __sys keys: '+Object.keys(globalThis.__sys||{}).join(', '));
        const units=(game.units||[]);
        const pick=units.find(u=>u.side==='friendly'&&u.role==='gunner')||units.find(u=>u.side==='friendly');
        const foe=units.find(u=>u.side==='hostile');
        for(const [label,u] of [['friendly squad unit',pick],['hostile unit',foe]]){
          if(!u)continue;
          const rows=[];
          for(const k of Object.keys(u).sort()){
            if(k[0]==='_')continue;
            const v=u[k];
            if(v===null||['string','number','boolean','undefined'].includes(typeof v))rows.push(k+': '+v);
            else if(typeof v==='object')rows.push(k+': '+js(v,300));
          }
          out.push('=== '+label+' field values\n'+rows.join('\n'));
        }
        const row=(table,key)=>{const t=api.getTable(table);out.push('=== '+table+'.'+key+'\n'+js(t?.[key]));};
        for(const k of ['soldier','militia','heavy','officer','corpsman'])row('ARCHETYPES',k);
        for(const k of ['lmg','hmg','mg','hBlade','militiaRifle','armyRifle'])row('WDEF',k);
        for(const k of ['lmg','hmg'])row('GUNS',k);
        const veh=api.getTable('VEHICLES')||{};
        for(const k of ['picketWalker','bastionWalker'])row('VEHICLES',k);
        const weap=api.getTable('WEAPONS')||{};
        for(const k of ['picketWalker','bastionWalker']){
          const w=veh[k]?.weapon,w2=veh[k]?.weapon2;
          for(const name of [w,w2])if(name)out.push('=== WEAPONS.'+name+'\n'+js(weap[name]));
        }
        const bt=api.getTable('BUILDABLES')||{};
        out.push('=== BUILDABLES (key | name | size | prop | cat | tier)\n'+Object.entries(bt).map(([k,v])=>[k,v?.name,js(v?.size,80),v?.prop,v?.cat,v?.colonyTier??v?.stage??''].join(' | ')).join('\n'));
        out.push('=== COLONY_PROPS\n'+js(api.getTable('COLONY_PROPS'),6000));
        out.push('=== CAMP_PROPS keys: '+Object.keys(api.getTable('CAMP_PROPS')||{}).join(', '));
        out.push('=== ROSTER_GARB / FACTION_GARB\n'+js(api.getTable('ROSTER_GARB'),1500)+'\n'+js(api.getTable('FACTION_GARB'),1500));
        out.push('=== OUTFITS: '+Object.keys(api.getTable('OUTFITS')||{}).join(', '));
        try{const bk=globalThis.__sys?.audio?.audio?.bank||{};out.push('=== VOICE faction '+FACTION+' bank m1_contact_1='+JSON.stringify(bk.vo_m1_contact_1)+' d1_contact_1='+JSON.stringify(bk.vo_d1_contact_1)+' m4_affirm='+JSON.stringify(Object.entries(bk).filter(([k])=>/^vo_m4_/.test(k)).slice(0,2))+' squad voices='+JSON.stringify((globalThis.__game?.squad||[]).map(u=>u.voice)));}catch(e){out.push('voice diag failed '+e);}try{const ot=api.getTable('OUTFITS')||{};out.push('=== FACTION '+FACTION+' (applied '+appliedFaction+') patch problems: '+JSON.stringify(patchReport)+'\nOUTFIT squads: '+Object.entries(ot).filter(([k])=>/imperial\.dominion:(stormtrooper|groundAssault|b1droid|rebelTrooper)/.test(k)).map(([k,v])=>k+'='+JSON.stringify(v&&v.squad)).join(' | '));}catch(_){}
        out.push('=== VEHICLES: '+Object.keys(veh).join(', '));
        out.push('=== WEAPONS (vehicle guns): '+Object.keys(weap).filter(k=>/^v[A-Z]/.test(k)||/walker|cannon|laser/i.test(k)).join(', '));
      }catch(error){out.push('spawnCode failed: '+error);}
      return out.join('\n\n');
    }
    function troopCode(game){
      const out=[];
      const cap=(t,n)=>t.length>n?t.slice(0,n)+'\n...[truncated '+(t.length-n)+']':t;
      const toks=['groundForces','civMilitia','militiaHold','postGuard','_defend','_defPost','rearmSoldier','friendlyTargets','deflect'];
      const fns=[];
      const add=(label,fn)=>{try{fns.push([label,Function.prototype.toString.call(fn)]);}catch(_){}};
      try{
        for(let o=game;o&&o!==Object.prototype;o=Object.getPrototypeOf(o))
          for(const k of Object.getOwnPropertyNames(o)){
            let v;try{v=game[k];}catch(_){continue;}
            if(typeof v==='function')add('game.'+k,v);
          }
        const sys=globalThis.__sys||{};
        for(const name of Object.keys(sys)){
          let o;try{o=sys[name];}catch(_){continue;}
          if(typeof o==='function')add('__sys.'+name,o);
          else if(o&&typeof o==='object')
            for(const k of Object.keys(o)){let v;try{v=o[k];}catch(_){continue;}if(typeof v==='function')add('__sys.'+name+'.'+k,v);}
        }
        out.push('=== functions scanned: '+fns.length);
        const want=['rearmSoldier','friendlyTargets','hostileTargets'];
        const index=[];
        for(const [label,text] of fns){
          const hit=toks.filter(t=>text.includes(t));
          if(hit.length)index.push(label+' ['+text.length+' chars] mentions: '+hit.join(', '));
        }
        out.push('=== index of functions that mention militia/defend/deflect tokens\n'+index.join('\n'));
        const sections=[
          ['game methods named in the diagnostics',([l])=>want.some(w=>l==='game.'+w)],
          ['postGuard / postArms / militiaTakeover / sentryPosts / colonistDefence / baseCombat / garrison',([l])=>/^__sys\.(postGuard|postArms|militiaTakeover|sentryPosts|colonistDefence|baseCombat|garrison)\b/.test(l)],
          ['combat / hit handling: hitReact, hitKnock, ballistics, soldier, combat, squad, armsPick',([l])=>/^__sys\.(hitReact|hitKnock|ballistics|soldier|combat|squad|armsPick|squadDoctrine)\b/.test(l)],
          ['anything else that mentions groundForces or civMilitia',([l,t])=>!/^__sys\.(postGuard|postArms|militiaTakeover|sentryPosts|colonistDefence|baseCombat|garrison|hitReact|hitKnock|ballistics|soldier|combat|squad|armsPick|squadDoctrine)\b/.test(l)&&/groundForces|civMilitia/.test(t)]
        ];
        for(const [title,test] of sections){
          const rows=fns.filter(test).slice(0,40);
          out.push('##### '+title+' ('+rows.length+' functions)');
          for(const [label,text] of rows)out.push('=== '+label+' ('+text.length+' chars)\n'+cap(text,5500));
        }
      }catch(error){out.push('troopCode failed: '+error);}
      return out.join('\n\n');
    }
    function gfCode(game){
      const out=[];
      try{
        const gf=globalThis.__sys?.gfmarch;
        out.push('gfmarch keys: '+Object.keys(gf||{}).join(', '));
        out.push('gfmarch.spawned size: '+(gf?.spawned?.size)+' · mod groups: '+groups.length+' · mod units: '+groups.reduce((n,g)=>n+g.units.length,0));
        const units=game?.units||[];
        const gfu=units.filter(u=>u.groundForces||u.militia);
        out.push('units total '+units.length+' · groundForces/militia units on map '+gfu.length+' · mod-tagged '+units.filter(u=>u._idKind).length);
        const by={};
        for(const u of gfu){const k=[u.side,u.role,u.dead?'dead':'',u.downed?'downed':'',u._ride?'ride':'',u.hidden?'hidden':'',u.gfAway?'rec':''].join('|');by[k]=(by[k]||0)+1;}
        out.push('groups: '+JSON.stringify(by));
        out.push('sample positions: '+gfu.slice(0,8).map(u=>u.name+' ('+Math.round(u.pos?.x??u.x??0)+','+Math.round(u.pos?.z??u.z??0)+') vis='+u.mesh?.visible+'/'+u.group?.visible+' hp='+u.hp).join('; '));
        const camp=game?.campaign||{};
        for(const k of Object.keys(camp)) if(/ground|gf|militia|force/i.test(k)){
          let t;try{t=JSON.stringify(camp[k]);}catch(_){t='?';}
          out.push('campaign.'+k+': '+(t&&t.length>1800?t.slice(0,1800)+'...':t));
        }
        for(const k of Object.keys(game||{})) if(/ground|gf|militia|march/i.test(k)){
          let t;try{t=JSON.stringify(game[k]);}catch(_){t=typeof game[k];}
          out.push('game.'+k+': '+(t&&t.length>600?t.slice(0,600)+'...':t));
        }
        out.push('spawned recs: '+[...(gf?.spawned||[])].slice(0,50).map(r=>r.name+'/'+r.weapon+'/hp'+r.hp+(r.ride?'/ride':'')+(r.away?'/away':'')).join('; '));
        out.push('nav ok: '+!!game?.nav+' · mode '+(game?.site?.mode)+' · site '+(game?.site?.name||game?.site?.id));
        out.push('mod version script active; BUILDABLES militiaPost prop: '+JSON.stringify(api.getTable('BUILDABLES')?.militiaPost?.prop));
      }catch(error){out.push('gfCode failed: '+(error?.stack||error));}
      return out.join('\n\n');
    }
    function buildText(game){
      const out=[];
      try{
        const B=api.getTable('BUILDABLES')||{};
        out.push('BUILDABLES rows: '+Object.keys(B).length);
        for(const k of ['housing','medTent','clinic','cottage','tent','generator','landingPad','colonyHall','turbineStation'])
          out.push('BUILDABLES.'+k+': '+JSON.stringify(B[k]));
        for(const [k,r] of Object.entries(B)) if(/motor|pool|garage|vehicle|depot|bay/i.test(k+' '+(r&&r.name||''))) out.push('MATCH BUILDABLES.'+k+': '+JSON.stringify(r));
        out.push('ALL ROWS key|name|size|prop:\n'+Object.entries(B).map(([k,r])=>k+'|'+(r&&r.name)+'|'+JSON.stringify(r&&r.size)+'|'+((r&&r.prop)||'')).join('\n'));
        const rx=/Housing Block|Field Hospital|Colony Habitat|Imperial Barracks|Imperial Medical|Officer Quarters/;
        const hits=[];
        const walk=(v,path,depth)=>{
          if(depth>5||hits.length>60||v==null)return;
          if(typeof v==='string'){if(rx.test(v))hits.push(path+' = '+v.slice(0,160));return;}
          if(typeof v!=='object')return;
          for(const [k,x] of Object.entries(v))walk(x,path+'.'+k,depth+1);
        };
        for(const t of ['BUILDABLES','COLONY_PROPS','CAMP_PROPS','TECH','CRAFT','VEHICLES','KINDS','GOVERNMENTS','COLONY_BUILDINGS','COLONY','FOB','TIPS','BUILD_INFO','STRUCTURES','HINTS'])
          try{const tab=api.getTable(t);if(tab)walk(tab,t,0);}catch(_){}
        out.push('table string hits ('+hits.length+'):\n'+hits.join('\n'));
        if(typeof document!=='undefined'){
          const els=[...document.querySelectorAll('*')].filter(e=>e.children.length<4&&rx.test((e.textContent||'').trim().slice(0,80))).slice(0,12);
          out.push('DOM elements showing building names ('+els.length+'):\n'+els.map(e=>{
            const attrs=e.getAttributeNames().map(a=>a+'="'+String(e.getAttribute(a)).slice(0,200)+'"').join(' ');
            const par=e.closest('[data-tip],[title],[data-k],[data-key],[data-b]');
            return '<'+e.tagName.toLowerCase()+' '+attrs+'> text="'+(e.textContent||'').trim().slice(0,60)+'" parentTip='+(par?(par.getAttribute('data-tip')||par.getAttribute('title')||'').slice(0,300):'');
          }).join('\n'));
        }
        try{
          const ship=game&&game.ship;
          if(!ship){out.push('SHIP: game.ship missing');}
          else{
            const f=n=>typeof n==='number'?+n.toFixed(2):n;
            out.push('SHIP keys: '+Object.keys(ship).join(', ')+'\nSHIP state='+ship.state+' visible='+(ship.g&&ship.g.visible)+' pos='+JSON.stringify(ship.pos));
            const lines=[];
            const walk=(o,d)=>{
              if(!o||d>6||lines.length>220)return;
              const g=o.geometry;
              lines.push('  '.repeat(d)+(o.type||'?')+' name="'+(o.name||'')+'" kids='+(o.children?o.children.length:0)+(o.isMesh?' mesh verts='+(g&&g.attributes&&g.attributes.position?g.attributes.position.count:'?')+' mat='+(Array.isArray(o.material)?o.material.length+'x':'')+((o.material&&o.material.color&&o.material.color.getHexString)?o.material.color.getHexString():''):'')
                +' pos='+(o.position?[f(o.position.x),f(o.position.y),f(o.position.z)].join(','):'')+' rot='+(o.rotation?[f(o.rotation.x),f(o.rotation.y),f(o.rotation.z)].join(','):'')+' scl='+(o.scale?[f(o.scale.x),f(o.scale.y),f(o.scale.z)].join(','):'')+(o.userData&&Object.keys(o.userData).length?' userData='+Object.keys(o.userData).join('/'):''));
              for(const c of (o.children||[]))walk(c,d+1);
            };
            walk(ship.g,0);
            out.push('SHIP.g hierarchy ('+lines.length+' lines):\n'+lines.join('\n'));
          }
          const air=game&&game.air;
          if(air){
            out.push('AIR keys: '+Object.keys(air).join(', '));
            for(const [k,v] of Object.entries(air)){
              if(Array.isArray(v)){const e=v[0];out.push('AIR.'+k+' ['+v.length+'] first='+(e&&typeof e==='object'?'{'+Object.keys(e).join(',')+'} craft='+e.craft+' kind='+e.kind+' phase='+e.phase+' state='+e.state:String(e)));}
            }
          }
        }catch(e){out.push('ship/air dump failed: '+(e&&e.stack||e));}
        try{
          const g=game||{};
          out.push('GAME keys: '+Object.keys(g).join(', '));
          const seen=new WeakSet();
          const safe=(v,d)=>{
            if(v==null||typeof v!=='object')return typeof v==='function'?'[fn]':v;
            if(seen.has(v)||d>2)return '[..]';
            seen.add(v);
            if(v.isObject3D)return '[Object3D '+(v.name||v.type)+']';
            if(Array.isArray(v))return v.slice(0,6).map(x=>safe(x,d+1));
            const o={};let n=0;for(const k of Object.keys(v)){if(n++>24)break;o[k]=safe(v[k],d+1);}return o;
          };
          for(const k of Object.keys(g)) if(/lz|land|pad|zone|home|base|site|start/i.test(k)){
            let t='';try{t=JSON.stringify(safe(g[k],0));}catch(_){t='[unserialisable]';}
            out.push('GAME.'+k+' = '+t.slice(0,900));
          }
          let root=(g.scene)||(g.world&&g.world.scene)||(g.ship&&g.ship.g&&g.ship.g.parent)||null;
          while(root&&root.parent)root=root.parent;
          if(root&&root.traverse){
            const hits=[];let total=0;
            root.traverse(o=>{
              total++;
              const nm=(o.name||'')+' '+((o.userData&&JSON.stringify(Object.keys(o.userData)))||'');
              const tex=o.material&&o.material.map&&(o.material.map.name||(o.material.map.image&&o.material.map.image.src)||'');
              if(hits.length<60&&(/lz|land|pad|helipad|zone|marker|decal/i.test(nm)||(tex&&/pad|lz|land|h\b/i.test(String(tex).slice(-80)))))
                hits.push(o.type+' name="'+(o.name||'')+'" pos='+(o.position?[o.position.x,o.position.y,o.position.z].map(n=>+n.toFixed(1)).join(','):'')+' tex='+String(tex).slice(-60)+' parent='+(o.parent&&o.parent.name||''));
            });
            out.push('SCENE objects='+total+' LZ/pad matches ('+hits.length+'):\n'+hits.join('\n'));
          } else out.push('SCENE root not found');
        }catch(e){out.push('LZ dump failed: '+(e&&e.stack||e));}
        try{
          let root=(game&&game.scene)||null; while(root&&root.parent)root=root.parent;
          const dress=[];
          root&&root.traverse&&root.traverse(o=>{if(o.name==='lzDressing')dress.push(o);});
          const f=n=>typeof n==='number'?+n.toFixed(2):n;
          for(const d of dress){
            out.push('lzDressing group pos='+[f(d.position.x),f(d.position.y),f(d.position.z)]+' rot='+[f(d.rotation.x),f(d.rotation.y),f(d.rotation.z)]+' kids='+d.children.length+' visible='+d.visible);
            for(const c of d.children){
              let bb='';try{c.geometry&&c.geometry.computeBoundingBox();const b=c.geometry&&c.geometry.boundingBox;if(b)bb=' bbox=['+[b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z].map(f)+']';}catch(_){}
              const m=c.material;
              out.push('  '+c.name+' type='+c.type+' pos='+[f(c.position.x),f(c.position.y),f(c.position.z)]+' rot='+[f(c.rotation.x),f(c.rotation.y),f(c.rotation.z)]+' scl='+[f(c.scale.x),f(c.scale.y),f(c.scale.z)]+bb+' verts='+(c.geometry&&c.geometry.attributes&&c.geometry.attributes.position?c.geometry.attributes.position.count:'-')+' attrs='+(c.geometry?Object.keys(c.geometry.attributes).join('/'):'')+' mat='+(m?m.type+' color='+(m.color&&m.color.getHexString?m.color.getHexString():'')+' map='+(m.map?(m.map.constructor.name+' '+(m.map.image&&(m.map.image.width+'x'+m.map.image.height))):'none')+' transparent='+m.transparent+' vcol='+m.vertexColors:'none')+' renderOrder='+c.renderOrder+' visible='+c.visible);
            }
            const dec=d.children.find(c=>c.name==='lz:decals');
            const img=dec&&dec.material&&dec.material.map&&dec.material.map.image;
            if(img){
              try{
                let cv=img; if(!(cv.toDataURL)){cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;cv.getContext('2d').drawImage(img,0,0);}
                const half=document.createElement('canvas');half.width=Math.max(1,(img.width/2)|0);half.height=Math.max(1,(img.height/2)|0);half.getContext('2d').drawImage(cv,0,0,half.width,half.height);
                const url=half.toDataURL('image/png'); out.push('lz:decals TEXTURE half-size '+half.width+'x'+half.height+' data url ('+url.length+' chars):\n'+url.slice(0,1500000));
                try{const g=dec.geometry,P=g.attributes.position,U=g.attributes.uv,L=game&&game._lzV||{x:0,z:0},seen=new Map();
                  for(let i=0;i+3<=P.count;i+=3){let ux0=9,uy0=9,ux1=-9,uy1=-9,cx=0,cz=0;for(let k=0;k<3;k++){const u=U.getX(i+k),v=U.getY(i+k);ux0=Math.min(ux0,u);ux1=Math.max(ux1,u);uy0=Math.min(uy0,v);uy1=Math.max(uy1,v);cx+=P.getX(i+k)/3;cz+=P.getZ(i+k)/3;}
                    if(Math.hypot(cx-L.x,cz-L.z)>16)continue;const key=[ux0,uy0,ux1,uy1].map(n=>n.toFixed(3)).join(',');const s=seen.get(key)||{n:0,x:0,z:0};s.n++;s.x+=cx;s.z+=cz;seen.set(key,s);}
                  out.push('decal triangles within 16m of pad, by uv rect (u0,v0,u1,v1: count @ world x,z):');
                  for(const [k,s] of seen)out.push('  '+k+': '+s.n+' @ '+(s.x/s.n).toFixed(1)+','+(s.z/s.n).toFixed(1));
                }catch(e){out.push('decal uv dump failed: '+e);}
              }catch(e){out.push('decals texture export failed: '+e);}
            } else out.push('lz:decals has no texture image (vertex colours or plain material)');
          }
          out.push('GAME._lzV='+JSON.stringify(game&&game._lzV)+' lampPos='+JSON.stringify(game&&game.lampPos).slice(0,200));
          try{out.push('_padOff source: '+String(game._padOff).slice(0,700));out.push('_lzOff source: '+String(game._lzOff).slice(0,700));}catch(_){}
        }catch(e){out.push('LZ decal dump failed: '+(e&&e.stack||e));}
        try{
          const g=game||{}, src=(fn,n)=>{try{return String(fn).slice(0,n||2500);}catch(_){return '[unreadable]';}};
          if(g.air&&typeof g.air.landAt==='function')out.push('=== game.air.landAt source ===\n'+src(g.air.landAt,4000));
          else out.push('game.air.landAt: '+typeof (g.air&&g.air.landAt));
          const seenFn=[];
          for(const k of Object.keys(g)){
            if(typeof g[k]==='function'&&/land|colon|deliver|ship|shuttle|arriv|drop|insert|refug|spawnCiv|lift|dust/i.test(k)&&seenFn.length<10){
              seenFn.push(k);out.push('=== game.'+k+' source ===\n'+src(g[k],1800));
            }
          }
          const sys=globalThis.__sys;
          if(sys){
            out.push('__sys keys: '+Object.keys(sys).join(', '));
            for(const k of Object.keys(sys)) if(/colon|deliver|ship|shuttle|land|arriv|dropship|refug|migr/i.test(k)){
              const o=sys[k]; out.push('__sys.'+k+' keys: '+(o&&typeof o==='object'?Object.keys(o).join(', '):typeof o));
              if(o&&typeof o.update==='function')out.push('__sys.'+k+'.update source:\n'+src(o.update,2500));
            }
          }
          const C=api.getTable('CRAFT')||{};
          out.push('CRAFT keys: '+Object.keys(C).join(', ')+'\nCRAFT.cargoShuttle='+JSON.stringify(C.cargoShuttle)+'\nCRAFT.kestrel='+JSON.stringify(C.kestrel));
          out.push('game.landings='+JSON.stringify(g.landings)+' colonyExtra keys='+(g.colonyExtra?Object.keys(g.colonyExtra).join(','):'')+' _colSys keys='+(g._colSys?Object.keys(g._colSys).join(','):''));
        }catch(e){out.push('landing dump failed: '+(e&&e.stack||e));}
        try{
          const g=game||{};
          let root=g.scene||null; while(root&&root.parent)root=root.parent;
          const f=n=>typeof n==='number'?+n.toFixed(1):n,hits=[];
          root&&root.traverse&&root.traverse(o=>{
            if(hits.length<120&&/umbrella|parasol|table|seat|bench|stool|chair|picnic|patio|sit/i.test(o.name||''))
              hits.push((o.type||'?')+' name="'+o.name+'" pos='+[f(o.position.x),f(o.position.y),f(o.position.z)]+' parent="'+(o.parent&&o.parent.name||'')+'" kids='+(o.children?o.children.length:0));
          });
          out.push('SEATING/UMBRELLA scene objects ('+hits.length+'):\n'+hits.join('\n'));
          out.push('BUILDABLES.foodHall: '+JSON.stringify((api.getTable('BUILDABLES')||{}).foodHall));
          out.push('BUILDABLES.diner: '+JSON.stringify((api.getTable('BUILDABLES')||{}).diner));
          for(const k of Object.keys(g)) if(/seat|sit|chair|table|interact|spot|slot|hangout|social/i.test(k)){
            let t='';try{t=JSON.stringify(Array.isArray(g[k])?g[k].slice(0,4):g[k]);}catch(_){t='[unserialisable]';}
            out.push('GAME.'+k+' = '+String(t).slice(0,500));
          }
          for(const tn of ['COLONY_PROPS','PROPS','INTERACTIONS','SEATS','FURNITURE']){
            try{const t=api.getTable(tn);if(t)out.push('TABLE '+tn+' keys: '+Object.keys(t).filter(k=>/umbrella|table|seat|bench|stool|chair|picnic|patio|foodhall|food/i.test(k)).join(', '));}catch(_){}
          }
        }catch(e){out.push('seating dump failed: '+(e&&e.stack||e));}
        try{
          out.push('=== WALKER PAINT / MATERIALS ===');
          const tabs2=api.tables;const names=Array.isArray(tabs2)?tabs2:(tabs2&&typeof tabs2==='object'?Object.keys(tabs2):[]);
          for(const tn of names){
            if(/paint|livery|camo|colou?r|tint/i.test(tn)){let t;try{t=api.getTable(tn);}catch(_){continue;}out.push('TABLE '+tn+': '+JSON.stringify(t).slice(0,1500));}
          }
          const f2=n=>typeof n==='number'?+n.toFixed(2):n;
          for(const v of (game.vehicles||[])){
            if(!['picketWalker','bastionWalker'].includes(v.kind))continue;
            out.push('VEHICLE '+v.kind+' keys: '+Object.keys(v).filter(k=>/paint|color|colour|tint|livery|loadout|parts|look|slot/i.test(k)).map(k=>k+'='+JSON.stringify(v[k]).slice(0,120)).join(' ; '));
            const root=v.g||v.mesh||v.group||v.obj;
            if(!root||!root.traverse){out.push('  no mesh root; keys: '+Object.keys(v).slice(0,60).join(','));continue;}
            const seen=new Map();
            root.traverse(o=>{
              if(!o.isMesh)return;
              const ms=Array.isArray(o.material)?o.material:[o.material];
              for(const m of ms){
                const key=[m&&m.type,m&&m.color&&m.color.getHexString&&m.color.getHexString(),m&&m.map?'map '+(m.map.image&&m.map.image.width)+'x'+(m.map.image&&m.map.image.height):'nomap',o.geometry&&o.geometry.attributes&&o.geometry.attributes.color?'vcol':'novcol'].join(' | ');
                const s=seen.get(key)||{n:0,names:[]};s.n++;if(s.names.length<4)s.names.push(o.name||'(unnamed)');seen.set(key,s);
              }
            });
            for(const [k,s] of seen)out.push('  '+k+' x'+s.n+' e.g. '+s.names.join(', '));
          }
        }catch(e){out.push('walker paint dump failed: '+(e&&e.stack||e));}
        try{
          out.push('=== WALKER ROWS + MESH TREE ===');
          const vt=api.getTable('VEHICLES')||{};
          for(const k of ['picketWalker','bastionWalker'])out.push('VEHICLES.'+k+' = '+JSON.stringify(vt[k]));
          const fx=n=>typeof n==='number'?+n.toFixed(3):n;
          for(const v of (game.vehicles||[])){
            if(!['picketWalker','bastionWalker'].includes(v.kind))continue;
            const root=v.g||v.mesh||v.group||v.obj;
            if(!root||!root.traverse)continue;
            out.push('TREE '+v.kind+' root keys: '+Object.keys(v).filter(k=>/^(g|mesh|group|obj|legs|gait|rig|parts|hull|turret|pos|rot|yaw|heading|size|bbox|scale)/i.test(k)).join(','));
            const walk=(o,d)=>{
              let b='';
              if(o.isMesh&&o.geometry){try{o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;b=' bbox['+[bb.min.x,bb.min.y,bb.min.z,bb.max.x,bb.max.y,bb.max.z].map(fx).join(',')+']';}catch(_){}}
              out.push(' '.repeat(d*2)+(o.name||'(unnamed)')+' '+(o.type||'')+' p['+[o.position.x,o.position.y,o.position.z].map(fx).join(',')+'] r['+[o.rotation.x,o.rotation.y,o.rotation.z].map(fx).join(',')+'] s['+[o.scale.x,o.scale.y,o.scale.z].map(fx).join(',')+']'+(o.visible===false?' HIDDEN':'')+b);
              if(d<7)for(const c of o.children||[])walk(c,d+1);
            };
            walk(root,0);
          }
          for(const k of ['picketWalker','bastionWalker']){
            const found=(game.vehicles||[]).find(v=>v.kind===k);
            if(!found)continue;
            const root=found.g||found.mesh||found.group||found.obj;
            if(root&&root.traverse&&k==='picketWalker'){out.push('(AT-ST tree above if present; otherwise place one on the map)');}
          }
        }catch(e){out.push('walker tree dump failed: '+(e&&e.stack||e));}
        try{
          out.push('=== MUSIC KEYS ===');
          const au=globalThis.__sys&&globalThis.__sys.audio;
          if(au){out.push('audio keys: '+Object.keys(au).join(', '));
            try{out.push('music.state: '+JSON.stringify(au.music&&au.music.state&&au.music.state()).slice(0,1500));}catch(e){out.push('music.state failed '+e);}
            for(const k of Object.keys(au))if(/music|track|stinger|jingle|song|cue/i.test(k)){try{const v=au[k];out.push('audio.'+k+' ('+typeof v+'): '+(typeof v==='function'?String(v).slice(0,400):JSON.stringify(v).slice(0,800)));}catch(_){}}}
          for(const tn of ['MUSIC','TRACKS','STINGERS','SONGS','AUDIO','SOUNDS']){try{const t=api.getTable(tn);if(t)out.push('TABLE '+tn+' keys: '+Object.keys(t).join(', ').slice(0,1500));}catch(_){}}
        }catch(e){out.push('music dump failed: '+e);}
        try{
          out.push('=== WALKER ICON DOM ===');
          const hits=[];
          const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
          for(let n=tw.nextNode();n&&hits.length<6;n=tw.nextNode())if(/\bAT-(ST|AT)\b/.test(n.nodeValue||''))hits.push(n.parentElement);
          for(const el of hits){
            let p=el;
            for(let d=0;d<6&&p;d++,p=p.parentElement){
              const media=[...p.querySelectorAll('img,canvas,svg,[style*="background-image"]')].slice(0,6);
              for(const m of media){
                const st=m.getAttribute&&m.getAttribute('style')||'';
                out.push('  text="'+(el.textContent||'').slice(0,30)+'" up'+d+' <'+m.tagName.toLowerCase()+' class="'+(m.getAttribute&&m.getAttribute('class')||'')+'" '+(m.width?m.width+'x'+m.height:'')+' src='+String(m.src||'').slice(0,120)+' style='+st.slice(0,160)+'>');
              }
              if(media.length)break;
            }
          }
        }catch(e){out.push('walker icon dump failed: '+e);}
        try{
          const tabs=api.tables;
          const list=Array.isArray(tabs)?tabs:(tabs&&typeof tabs==='object'?Object.keys(tabs):[]);
          out.push('api.tables ('+list.length+'): '+list.join(', '));
          let found=0;
          for(const tn of list){
            let t;try{t=api.getTable(tn);}catch(_){continue;}
            if(!t||typeof t!=='object')continue;
            for(const [k,v] of Object.entries(t)){
              let j='';try{j=JSON.stringify(v)||'';}catch(_){continue;}
              if((/parasol/i.test(k)||/parasol/i.test(j.slice(0,600)))&&found<12){found++;out.push('PARASOL '+tn+'.'+k+' = '+j.slice(0,700));}
            }
          }
          const civ=(game.units||[]).filter(u=>u&&(u.civilian||/colonist|civilian/i.test(String(u.role||u.kind||''))||u.isColonist)).slice(0,8);
          out.push('COLONIST samples ('+civ.length+'):');
          for(const u of civ){
            const parts=[];
            for(const k of Object.keys(u)){
              if(/task|act|goal|target|dest|seat|sit|state|mode|job|order|path|stuck|wait|idle|social|break/i.test(k)){
                let v=u[k];try{v=typeof v==='object'?JSON.stringify(v):String(v);}catch(_){v='[?]';}
                parts.push(k+'='+String(v).slice(0,90));
              }
            }
            out.push('  '+(u.name||u.id||'?')+' pos='+JSON.stringify(u.pos&&{x:+u.pos.x.toFixed(1),z:+u.pos.z.toFixed(1)})+' '+parts.join(' | '));
          }
        }catch(e){out.push('parasol dump failed: '+(e&&e.stack||e));}
        out.push('api keys: '+Object.keys(api).sort().join(', '));
      }catch(error){out.push('buildText failed: '+(error?.stack||error));}
      return out.join('\n\n');
    }
    // Base centre: the primary base yard, or the landing zone of the outpost the squad holds.
    function baseAnchor(game){
      const yard=game?.L?.yard;
      if(yard&&Number.isFinite(yard.x)&&Number.isFinite(yard.z))return yard;
      const lz=game?._lzV;
      if(lz&&Number.isFinite(lz.x)&&Number.isFinite(lz.z))return {x:lz.x,z:lz.z};
      return null;
    }
    function availability(game,id){
      const tier=tiers[id];
      if(!tier)return 'Unknown request.';
      if((tier.faction||'empire')!==FACTION)return 'Not available to this faction.';
      if(globalThis.__coop?.session?.active)return 'Available in single-player only.';
      if(!game?.site || !['fob','outpost'].includes(game.site.mode||'fob') || !baseAnchor(game) ||
         !game.nav || typeof globalThis.__sys?.gfmarch?.spawn!=='function' || !game.removeCivilian ||
         globalThis.__director?.active?.name!=='tactical')return 'Visit your primary base in the tactical view.';
      if(!Number.isFinite(game.campaign?.ship?.credits))return 'Credits are unavailable.';
      if(tier.endgame){
        const tech=api.getTable('TECH')||{},done=game.campaign?.ship?.hub?.tech?.done||[];
        const shipTiers=Object.entries(tech).filter(([,v])=>v.branch==='ship' && Number.isFinite(v.tier));
        const highest=Math.max(0,...shipTiers.map(([,v])=>v.tier));
        if(!highest || !shipTiers.some(([key,v])=>v.tier===highest && done.includes(key)))
          return 'Requires a highest-tier ship research project.';
      }
      if(game.campaign.ship.credits<tier.cost)return 'Insufficient credits.';
      return '';
    }
    function positions(game,count,centre){
      const c=centre||baseAnchor(game),nav=game.nav,spots=[],seen=new Set();
      const r0=centre?1.5:6, rk=centre?1.7:1.4;
      for(let i=0;i<256 && spots.length<count;i++){
        const angle=i*2.399963229728653,r=r0+Math.sqrt(i)*rk;
        const cell=nav.nearestFree(c.x+Math.cos(angle)*r,c.z+Math.sin(angle)*r,3);
        if(!cell)continue;
        const key=cell.join(',');
        if(seen.has(key))continue;
        seen.add(key);
        spots.push({x:nav.minX+cell[0]+.5,z:nav.minZ+cell[1]+.5});
      }
      return spots;
    }
    function removeGroup(game,group){
      for(const unit of group.units){
        try{
          clearSupportLook(unit);
          if(game.units?.includes(unit))game.removeCivilian(unit);
        }catch(_){}
      }
      for(const rec of group.recs||[]){
        try{globalThis.__sys?.gfmarch?.spawned?.delete?.(rec);}catch(_){}
      }
    }
    // Spawns one armed friendly unit through the game's own Ground Forces spawner, so it uses the game's
    // base-defence behaviour. If a custom weapon is not accepted, the fallback weapon is tried.
    function spawnArmed(game,spec,x,z){
      const gf=globalThis.__sys.gfmarch;
      let lastError=null;
      for(const weapon of spec.fallback?[spec.weapon,spec.fallback]:[spec.weapon]){
        const rec={name:spec.name,maxHp:spec.maxHp,hp:spec.maxHp,weapon,kills:0,downed:false};
        try{
          const unit=gf.spawn(game,rec,x,z);
          if(!unit)throw Error('no clear ground');
          return {unit,rec};
        }catch(error){
          lastError=error;
          try{gf.spawned?.delete?.(rec);}catch(_){}
        }
      }
      throw lastError||Error('spawn failed');
    }
    // ---- Troop shuttle: a scripted Imperial shuttle (visual only) delivers and collects the troopers. ----
    const shuttleRoots=(globalThis.__imperialShuttleRoots=globalThis.__imperialShuttleRoots||new Set());
    let flights=[],flightLoop=0,lastFlightTime=null;
    const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
    const lerp=(a,b,t)=>a+(b-a)*t;
    function nearFree(game,x,z){
      const nav=game.nav;
      try{const c=nav.nearestFree(x,z,.4);return !!c&&c[0]===Math.floor(x-nav.minX)&&c[1]===Math.floor(z-nav.minZ);}catch(_){return false;}
    }
    function clearSpot(game,centre,minR){
      const c=centre||baseAnchor(game);
      if(!c)return null;
      for(let r=minR||10;r<=64;r+=4){
        for(let k=0;k<12;k++){
          const a=k*Math.PI/6+r*.37,x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r;
          let ok=true;
          for(let dx=-3;dx<=3&&ok;dx+=3)for(let dz=-3;dz<=3&&ok;dz+=3)ok=nearFree(game,x+dx,z+dz);
          if(ok)return {x,z};
        }
      }
      return null;
    }
    // Land on the founding landing pad when we know where it is.
    // Learn where the game's own ship actually sets down (the real pad centre and heading).
    const learnedPad=new Map();
    api.registerSystem({name:'imperialPadLearn',every:.25,update(game){
      try{
        const s=game?.ship,g=s?.g;
        if(!g||s.state!=='landed'||!g.position||g.position.y>.6)return;
        const p=s.pos&&Number.isFinite(s.pos.x)?s.pos:g.position;
        if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return;
        learnedPad.set(game.site?.id??'',{x:p.x,z:p.z,ry:g.rotation?.y});
      }catch(_){}
    }});
    function padSpot(game){
      const k=learnedPad.get(game?.site?.id??'');
      if(k)return {x:k.x,z:k.z,ry:k.ry};
      const lz=game?._lzV;
      return lz&&Number.isFinite(lz.x)&&Number.isFinite(lz.z)?{x:lz.x,z:lz.z}:null;
    }
    function headingOf(land){
      return Number.isFinite(land?.ry)?{x:Math.sin(land.ry),z:Math.cos(land.ry)}:(()=>{const a=Math.random()*Math.PI*2;return {x:Math.cos(a),z:Math.sin(a)};})();
    }
    const RAMP_END=6.8;
    function rampPoint(land,d,k){
      const side=((k%3)-1)*.9, back=Math.floor(k/3)*.5;
      return {x:land.x-d.x*(RAMP_END+back)+(-d.z)*side,z:land.z-d.z*(RAMP_END+back)+d.x*side};
    }
    let walkers=[],walkLoop=0,lastWalkTime=null;
    function stepWalkers(){
      walkLoop=0;
      const game=currentGame,now=game?.time||0;
      const dt=lastWalkTime==null?0:Math.min(.25,Math.max(0,now-lastWalkTime));lastWalkTime=now;
      walkers=walkers.filter(w=>{
        const u=w.unit;
        if(!alive(game,u)||!u.pos)return false;
        w.t+=dt;
        const dx=w.to.x-u.pos.x,dz=w.to.z-u.pos.z,dist=Math.hypot(dx,dz);
        if(dist<1.2||w.t>9)return false;
        const step=Math.min(dist,2.2*dt);u.pos.x+=dx/dist*step;u.pos.z+=dz/dist*step;
        return true;
      });
      if(walkers.length)walkLoop=requestAnimationFrame(stepWalkers);else lastWalkTime=null;
    }
    function walkTo(unit,to){
      unit.post={x:to.x,z:to.z};
      walkers.push({unit,to:{x:to.x,z:to.z},t:0});
      if(!walkLoop)walkLoop=requestAnimationFrame(stepWalkers);
    }
    function makeShuttle(game){
      const src=game?.ship?.g;
      if(!src||typeof src.clone!=='function')return null;
      try{
        const g=src.clone(true);
        g.visible=true;
        (src.parent||game.scene)?.add(g);
        shuttleRoots.add(g);
        return g;
      }catch(error){api.warn('Troop shuttle: '+error);return null;}
    }
    // Find the rear ramp and add a dark cabin opening that shows while it is lowered.
    function rigShuttle(g){
      let rampMesh=null,sample=null;
      g.traverse(o=>{
        if(!rampMesh&&o.name==='prop:imperial.dominion:kestrelRamp')rampMesh=o;
        if(!sample&&o.isMesh&&o.geometry?.attributes?.position?.count===24&&!Array.isArray(o.material))sample=o;
      });
      const ramp=rampMesh?.parent?.parent||null;
      let panel=null;
      if(ramp&&ramp.parent&&sample){
        try{
          panel=sample.clone();
          panel.material=sample.material.clone();
          panel.material.color?.setHex(0x040506);
          if('map' in panel.material)panel.material.map=null;
          panel.material.needsUpdate=true;
          panel.scale.set(2.5,1.45,.1);panel.position.set(0,1.15,-5.56);panel.rotation.set(0,0,0);
          panel.visible=false;
          ramp.parent.add(panel);
        }catch(_){panel=null;}
      }
      return {ramp,closed:ramp?ramp.rotation.x:0,panel};
    }
    globalThis.__imperialRig=rigShuttle;
    function setRamp(f,o){
      f.open=o;
      const r=f.rig;
      if(!r)return;
      if(r.ramp)r.ramp.rotation.x=r.closed+(-0.3-r.closed)*o;
      if(r.panel)r.panel.visible=o>.05;
    }
    function dropFlight(f){
      try{f.g.parent?.remove(f.g);}catch(_){}
      shuttleRoots.delete(f.g);
    }
    function startFlight(game,spot,d,hooks){
      const g=makeShuttle(game);
      if(!g)return null;
      const f={g,spot,d,hooks,phase:'in',t:0,dwell:0,open:0};
      try{f.rig=rigShuttle(g);}catch(e){api.warn('Shuttle rig: '+e);}
      g.position.set(spot.x-d.x*90,38,spot.z-d.z*90);
      g.rotation.set(0,Math.atan2(d.x,d.z),0);
      flights.push(f);
      if(!flightLoop)flightLoop=requestAnimationFrame(stepFlights);
      return f;
    }
    function stepFlights(){
      flightLoop=0;
      if(!flights.length){lastFlightTime=null;return;}
      const game=currentGame,now=game?.time||0;
      const dt=lastFlightTime==null?0:Math.min(.25,Math.max(0,now-lastFlightTime));
      lastFlightTime=now;
      for(let i=flights.length-1;i>=0;i--){
        const f=flights[i],{spot,d,g}=f;
        f.t+=dt;
        let s=0,y=0;
        if(f.phase==='in'){const u=f.t/9;s=lerp(-90,-8,1-(1-Math.min(1,u))**2);y=lerp(38,9,ease(u));if(u>=1){f.phase='down';f.t=0;}}
        else if(f.phase==='down'){const u=f.t/5;s=lerp(-8,0,ease(u));y=lerp(9,0,ease(u));if(u>=1){f.phase='dwell';f.t=0;try{f.hooks.onLanded?.(f);}catch(e){api.warn('Shuttle landed hook: '+e);}}}
        else if(f.phase==='dwell'){
          try{f.hooks.step?.(f,dt);}catch(e){api.warn('Shuttle step hook: '+e);}
          let ready=true;try{ready=f.hooks.ready?f.hooks.ready(f):true;}catch(_){}
          if((f.t>=3.5&&ready)||f.t>=18){f.phase='close';f.t=0;}
        }
        else if(f.phase==='close'){if(f.t/1.5>=1){f.phase='up';f.t=0;}}
        else if(f.phase==='up'){const u=f.t/4;s=lerp(0,12,ease(u));y=lerp(0,14,ease(u));if(u>=1){f.phase='out';f.t=0;}}
        else if(f.phase==='out'){const u=f.t/9;s=lerp(12,95,u*u);y=lerp(14,40,ease(u));if(u>=1){dropFlight(f);flights.splice(i,1);try{f.hooks.onGone?.(f);}catch(_){}continue;}}
        g.position.set(spot.x+d.x*s,y,spot.z+d.z*s);
        setRamp(f,f.phase==='dwell'?ease(f.t/1.2):f.phase==='close'?1-ease(f.t/1.5):0);
      }
      if(flights.length)flightLoop=requestAnimationFrame(stepFlights);
    }
    function clearFlights(){for(const f of flights)dropFlight(f);flights=[];}
    const alive=(game,u)=>u&&!u.dead&&game.units?.includes(u);
    function spawnMember(game,tier,i,spot,baseHp){
      const kind=memberKind(tier,i);
      const role=roles[kind];
      const name=kind==='vader'?'Darth Vader':kind==='advisor'?'Sith Advisor':kind==='jediKnight'?'Jedi Knight':kind==='jediMaster'?'Jedi Master':kind==='jediElder'?'Jedi Elder':kind==='rebel'?rebelName():
        (globalThis.__imperialSerialFor?globalThis.__imperialSerialFor('trooper'+Date.now()+'/'+i+'/'+Math.random()):(kind==='death'?'Death Trooper '+i:'Imperial Trooper '+(i+1)));
      const maxHp=Math.round(baseHp*role.hp);
      const made1=spawnArmed(game,{name,maxHp,weapon:role.weapon,fallback:role.fallback},spot.x,spot.z);
      const unit=made1.unit;
      Object.assign(unit,{maxHp,hp:maxHp,voice:voiceFor(role.voices[i%role.voices.length]),militiaHold:role.hold,_idKind:kind,_idIdx:i});
      if(role.armour)unit.armour=Math.max(+unit.armour||0,role.armour);
      try{applySupportLook(unit,kind);}catch(error){api.warn('Assistance look: '+error);}
      return made1;
    }
    function request(game,id){
      const why=availability(game,id);
      if(why)return why;
      const tier=tiers[id];
      const baseHp=game.squad?.find(u=>Number.isFinite(u.maxHp) && u.maxHp>0)?.maxHp||100;
      // Preferred: land a shuttle on clear ground and unload the troopers from it.
      const land=padSpot(game)||clearSpot(game,baseAnchor(game),10);
      if(land){
        const d=headingOf(land);
        const centre={x:land.x-d.x*12,z:land.z-d.z*12};
        const spots=positions(game,tier.count,centre);
        if(spots.length>=tier.count){
          const group={units:[],recs:[],expires:Infinity,phase:'inbound',queue:spots.map((spot,i)=>({i,spot})),tier,baseHp,done:false,land,d,_t0:game.time||0};
          const f=startFlight(game,land,d,{
            onLanded:fl=>{group.flight=fl;group.phase='landing';group.expires=(currentGame?.time||0)+duration;},
            ready:()=>!group.queue.length
          });
          if(f){
            game.campaign.ship.credits-=tier.cost;
            groups.push(group);
            game.alert?.((FACTION==='empire'?'Imperial':FACTION==='trade'?'Federation':'Rebel')+' transport inbound with '+tier.name+'.','info',5);
            return '';
          }
        }
      }
      // Fallback: place the troopers straight away.
      const spots=positions(game,tier.count);
      if(spots.length<tier.count)return 'Not enough clear ground near the base.';
      const made=[];
      try{
        for(let i=0;i<tier.count;i++)made.push(spawnMember(game,tier,i,spots[i],baseHp));
      }catch(error){
        removeGroup(game,{units:made.map(m=>m.unit),recs:made.map(m=>m.rec)});
        api.warn('Assistance spawn failed: '+(error?.stack||error));
        return 'Deployment failed ('+(error?.message||error)+'). No credits were spent.';
      }
      game.campaign.ship.credits-=tier.cost;
      groups.push({units:made.map(m=>m.unit),recs:made.map(m=>m.rec),expires:(game.time||0)+duration,phase:'active',queue:[],done:false,tier,baseHp,_t0:game.time||0});
      game.alert?.(tier.name+' reinforcements have arrived.','info',5);
      return '';
    }
    function startPickup(game,group){
      const living=group.units.filter(u=>alive(game,u));
      if(!living.length){group.done=true;removeGroup(game,group);return;}
      const c={x:0,z:0};for(const u of living){c.x+=u.pos?.x||0;c.z+=u.pos?.z||0;}
      c.x/=living.length;c.z/=living.length;
      const land=padSpot(game)||clearSpot(game,c,6)||clearSpot(game,baseAnchor(game),10);
      if(!land){group.done=true;removeGroup(game,group);return;}
      const d=headingOf(land);
      const ramp={x:land.x-d.x*6,z:land.z-d.z*6};
      group.phase='pickup';
      const f=startFlight(game,land,d,{
        onLanded:()=>{group.boarding=true;for(const u of group.units)if(alive(game,u))u.post={x:ramp.x,z:ramp.z};},
        step:(fl,dt)=>{
          if(fl.open<.85)return;
          for(const u of group.units.slice()){
            if(!alive(game,u))continue;
            const p=u.pos;
            if(!p){boardOne(game,group,u);continue;}
            const dx=ramp.x-p.x,dz=ramp.z-p.z,dist=Math.hypot(dx,dz);
            if(dist<1.4){boardOne(game,group,u);continue;}
            const step=Math.min(dist,3*dt);p.x+=dx/dist*step;p.z+=dz/dist*step;
          }
        },
        ready:()=>!group.units.some(u=>alive(game,u)),
        onGone:()=>{removeGroup(currentGame||game,group);group.done=true;}
      });
      if(f)game.alert?.((FACTION==='empire'?'Imperial':FACTION==='trade'?'Federation':'Rebel')+' transport inbound to collect the troops.','info',5);
      else{group.done=true;removeGroup(game,group);}
    }
    function boardOne(game,group,unit){
      const idx=group.units.indexOf(unit);
      try{clearSupportLook(unit);if(game.units?.includes(unit))game.removeCivilian(unit);}catch(_){}
      try{const rec=group.recs[idx];if(rec)globalThis.__sys?.gfmarch?.spawned?.delete?.(rec);}catch(_){}
    }
    // Save/load: the game does not keep our troopers, so remember them ourselves and put them back after a load.
    const SAVE_KEY='imperialAssistState';
    const readSaved=()=>{try{return JSON.parse(localStorage.getItem(SAVE_KEY)||'null');}catch(_){return null;}};
    const writeSaved=v=>{try{if(v)localStorage.setItem(SAVE_KEY,JSON.stringify(v));else localStorage.removeItem(SAVE_KEY);}catch(_){}};
    function snapshot(game){
      const list=[];
      for(const g of groups){
        if(g.done||!g.tier)continue;
        const id=Object.keys(tiers).find(k=>tiers[k]===g.tier);if(!id)continue;
        const idx=g.units.filter(u=>alive(game,u)).map(u=>u._idIdx).filter(Number.isInteger);
        const pending=(g.queue||[]).map(j=>j.i);
        if(!idx.length&&!pending.length)continue;
        list.push({id,idx:idx.concat(pending),t0:g._t0??(game.time||0),expires:Number.isFinite(g.expires)?g.expires:(game.time||0)+duration,baseHp:g.baseHp});
      }
      return list;
    }
    let savedSig='';
    function persist(game){
      const list=snapshot(game),sig=JSON.stringify(list);
      if(sig===savedSig)return;
      savedSig=sig;
      writeSaved(list.length?{site:game.site?.id??'',list}:null);
    }
    function restoreSaved(game){
      const rec=readSaved();
      if(!rec||rec.site!==(game.site?.id??''))return;
      const now=game.time||0;let restored=0;
      for(const s of rec.list||[]){
        const tier=tiers[s.id];
        if(!tier||now<s.t0||now>=s.expires)continue;
        const land=padSpot(game)||clearSpot(game,baseAnchor(game),10);
        const spots=positions(game,s.idx.length,land?{x:land.x,z:land.z}:undefined);
        if(spots.length<s.idx.length)continue;
        const group={units:[],recs:[],expires:s.expires,phase:'active',queue:[],done:false,tier,baseHp:s.baseHp,_t0:s.t0};
        try{
          s.idx.forEach((i,n)=>{const m=spawnMember(game,tier,i,spots[n],s.baseHp||100);group.units.push(m.unit);group.recs.push(m.rec);});
        }catch(error){api.warn('Assistance restore failed: '+(error?.message||error));removeGroup(game,group);continue;}
        groups.push(group);restored++;
      }
      if(restored)game.alert?.('Reinforcements are still on the field.','info',5);
      else writeSaved(null);
      savedSig='';
    }
    function tick(game){
      const newGame=currentGame!==game, siteSwitch=!newGame&&activeSite!==game.site;
      if(newGame || siteSwitch){
        for(const group of groups)for(const unit of group.units)clearSupportLook(unit);
        groups=[];clearFlights();
      }
      currentGame=game;
      if(activeSite!==game.site){
        groups=[];clearFlights();activeSite=game.site;
      }
      if(siteSwitch){writeSaved(null);savedSig='';}
      else if(newGame){try{restoreSaved(game);}catch(error){api.warn('Assistance restore: '+(error?.message||error));}}
      for(let i=groups.length-1;i>=0;i--){
        const group=groups[i];
        if(group.done){groups.splice(i,1);continue;}
        if(group.phase==='inbound')continue;
        if(group.phase==='pickup')continue;
        // unload queued troopers from the landed shuttle, a few at a time
        if(group.queue?.length){
          if(group.flight&&group.flight.open<.85)continue;
          for(let n=0;n<3&&group.queue.length;n++){
            const job=group.queue.shift();
            try{
              const made1=spawnMember(game,group.tier,job.i,rampPoint(group.land,group.d,job.i),group.baseHp);
              group.units.push(made1.unit);group.recs.push(made1.rec);
              walkTo(made1.unit,job.spot);
            }catch(error){api.warn('Assistance unload failed: '+(error?.message||error));}
          }
          if(!group.queue.length){
            if(!group.units.length){
              game.campaign.ship.credits+=group.tier.cost;
              game.alert?.('The transport could not unload. Credits refunded.','info',5);
              group.done=true;continue;
            }
            group.phase='active';
          }
          continue;
        }
        if(!group.units.length)continue;
        if((game.time||0)>=group.expires){
          if(group.phase==='active'||group.phase==='landing')startPickup(game,group);
          continue;
        }
        if(group.units.every(u=>u.dead || !game.units?.includes(u))){
          removeGroup(game,group);groups.splice(i,1);
        }
      }
      try{persist(game);}catch(_){}
    }
    api.registerSystem({name:'imperialAssistanceRuntime',every:.25,update:tick});
    if(typeof document!=='undefined' && document.documentElement){
      const style=document.createElement('style');
      style.textContent=`
        .id-assist-dialog{position:fixed;left:20px;top:50%;transform:translateY(-50%);
          margin:0;width:min(380px,90vw);max-height:85vh;overflow:auto;
          background:#1d292e;color:#e1e8ea;border:1px solid #6c8189;
          border-top:3px solid #e8b65b;padding:18px;z-index:9999;font:14px/1.4 system-ui,sans-serif}
        .id-assist-dialog::backdrop{background:#080e1280}
        .id-assist-dialog h2{font-size:19px;letter-spacing:.06em;margin:0 0 6px}
        .id-assist-dialog p,.id-assist-tier small{color:#a9bbc2}
        .id-assist-tier{border:1px solid #43545a;background:#253238;padding:10px;margin:7px 0}
        .id-assist-tier b,.id-assist-tier small{display:block}
        .id-assist-tier strong{color:#edbd62;float:right}
        .id-assist-dialog button{color:#f0d399;background:#303e44;border:1px solid #687b83;padding:7px 14px;cursor:pointer}
        .id-assist-dialog button:disabled{opacity:.5;cursor:default}
      `;
      document.head.appendChild(style);
      let dialog;
      function open(){
        if(dialog?.isConnected)return;
        dialog=document.createElement('dialog');dialog.className='id-assist-dialog';
        const heading=document.createElement('h2');heading.textContent='Request Assistance';
        const note=document.createElement('p');
        note.textContent='An Imperial shuttle lands and unloads reinforcements to defend your base. After 15 minutes it returns to collect the survivors. Requests spend credits.';
        dialog.append(heading,note);
        const status=document.createElement('p');
        function refresh(){
          for(const button of dialog.querySelectorAll('[data-assist-tier]')){
            const why=availability(currentGame,button.dataset.assistTier);
            button.disabled=!!why;button.title=why||'Confirm deployment';
            const reason=button.parentElement?.querySelector('.id-assist-why');
            if(reason)reason.textContent=why;
          }
        }
        for(const [id,tier] of Object.entries(tiers)){
          if((tier.faction||'empire')!==FACTION)continue;
          const row=document.createElement('div');row.className='id-assist-tier';
          const cost=document.createElement('strong');cost.textContent=tier.cost.toLocaleString()+' credits';
          const label=document.createElement('b');label.textContent=tier.name;
          const detail=document.createElement('small');
          detail.textContent=tier.note;
          const button=document.createElement('button');button.textContent='Request';button.dataset.assistTier=id;
          button.onclick=()=>{
            if(!globalThis.confirm('Spend '+tier.cost.toLocaleString()+' credits on '+tier.name+'?'))return;
            const why=request(currentGame,id);
            status.textContent=why||'Reinforcements deployed.';refresh();
          };
          const whyLine=document.createElement('small');whyLine.className='id-assist-why';whyLine.style.cssText='display:block;color:#e6b14a;margin-top:4px';
          row.append(cost,label,detail,button,whyLine);dialog.appendChild(row);
        }
        const diag=document.createElement('button');diag.textContent='Collect diagnostics';
        const box=document.createElement('textarea');box.readOnly=true;box.rows=8;
        box.style.cssText='display:none;width:100%;margin-top:8px;background:#10191e;color:#cfe0e4;font:11px monospace';
        diag.onclick=()=>{box.value=diagnostics(currentGame);box.style.display='block';box.select();};
        const close=document.createElement('button');close.textContent='Close';close.onclick=()=>dialog.close();
        const code=document.createElement('button');code.textContent='Collect spawn code';
        code.onclick=()=>{
          const text=spawnCode(currentGame);box.value=text;box.style.display='block';
          try{
            const a=document.createElement('a');
            a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
            a.download='imperial-dominion-spawn-code.txt';document.body.appendChild(a);a.click();a.remove();
          }catch(_){box.select();}
        };
        const troop=document.createElement('button');troop.textContent='Collect troop code';
        troop.onclick=()=>{
          const text=troopCode(currentGame);box.value=text;box.style.display='block';
          try{
            const a=document.createElement('a');
            a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
            a.download='imperial-dominion-troop-code.txt';document.body.appendChild(a);a.click();a.remove();
          }catch(_){box.select();}
        };
        const gfb=document.createElement('button');gfb.textContent='Collect ground forces';
        gfb.onclick=()=>{
          const text=gfCode(currentGame);box.value=text;box.style.display='block';
          try{
            const a=document.createElement('a');
            a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
            a.download='imperial-dominion-ground-forces.txt';document.body.appendChild(a);a.click();a.remove();
          }catch(_){box.select();}
        };
                const bt=document.createElement('button');bt.textContent='Collect building text';
        bt.onclick=()=>{
          const text=buildText(currentGame);box.value=text;box.style.display='block';
          try{
            const a=document.createElement('a');
            a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
            a.download='imperial-dominion-building-text.txt';document.body.appendChild(a);a.click();a.remove();
          }catch(_){box.select();}
        };
        dialog.append(status,bt,box,close); // diag/code/troop/gfb collectors kept but hidden from the panel
        dialog.addEventListener('close',()=>{dialog.remove();dialog=null;},{once:true});
        document.body.appendChild(dialog);refresh();dialog.showModal();
      }
      function attach(){
        for(const orbital of document.querySelectorAll('.hud-airpop button[data-orbital]')){
          if(orbital.parentElement?.querySelector('[data-id-assistance]'))continue;
          const button=document.createElement('button');button.className='hud-sub';
          button.dataset.idAssistance='1';button.textContent='Request Assistance';
          button.setAttribute('role','menuitem');
          button.addEventListener('click',event=>{
            event.preventDefault();event.stopImmediatePropagation();open();
          });
          orbital.after(button);
        }
      }
      function attachCas(){
        for(const reinforce of document.querySelectorAll('button')){
          if(reinforce.dataset.idAssistance)continue;
          const label=(reinforce.textContent||'').trim().toLowerCase();
          if(!/^reinforce/.test(label))continue;
          if(!reinforce.closest('[class*="cas"],[class*="orbital"],[class*="Cas"],[class*="Orbital"],[class*="planner"],[id*="cas"]') && !document.querySelector('[class*="cas"]'))continue;
          const host=reinforce.parentElement;
          if(!host || host.querySelector('[data-id-assistance]'))continue;
          const button=reinforce.cloneNode(true);
          for(const name of [...button.getAttributeNames()])if(name.startsWith('data-')||name==='id'||name==='disabled'||name==='title'||name==='aria-pressed')button.removeAttribute(name);
          button.classList.remove('active','on','sel','selected','locked','disabled');
          button.dataset.idAssistance='1';
          let named=false;
          const walker=document.createTreeWalker(button,NodeFilter.SHOW_TEXT);
          for(let node=walker.nextNode();node;node=walker.nextNode()){
            if(!node.nodeValue.trim())continue;
            if(!named){node.nodeValue='REQUEST ASSISTANCE';named=true;}else node.nodeValue='';
          }
          if(!named)button.textContent='REQUEST ASSISTANCE';
          for(const lock of button.querySelectorAll('svg[class*="lock"],[class*="lock"]'))lock.remove();
          button.title='Request Imperial reinforcements';
          button.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();open();},true);
          reinforce.after(button);
        }
      }
      const attachAll=()=>{try{attachCas();}catch(_){}};
      new MutationObserver(attachAll).observe(document.documentElement,{subtree:true,childList:true});
      attachAll();
    }
  }catch(error){api.warn('Assistance runtime: '+error);}

}
