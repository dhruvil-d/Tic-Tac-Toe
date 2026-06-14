import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import edge from 'selenium-webdriver/edge.js';
import { expect } from 'chai';

const URL = 'http://localhost:5173';

const BROWSERS = ['chrome', 'MicrosoftEdge'];

for (const browserName of BROWSERS) {
  describe(`Tic Tac Toe E2E Tests - ${browserName}`, function () {
    this.timeout(40000); // 40 seconds
    let driver;

    before(async function () {
      let builder = new Builder().forBrowser(browserName);
      if (browserName === 'chrome') {
        const options = new chrome.Options();
        options.addArguments('--headless=new');
        builder = builder.setChromeOptions(options);
      } else if (browserName === 'MicrosoftEdge') {
        const options = new edge.Options();
        options.addArguments('--headless');
        builder = builder.setEdgeOptions(options);
      }
      try {
        driver = await builder.build();
      } catch (err) {
        console.warn(`Could not start ${browserName}:`, err.message);
        this.skip();
      }
    });

    after(async function () {
      if (driver) {
        await driver.quit();
      }
    });

    beforeEach(async function () {
      if (!driver) return;
      await driver.get(URL);
      await driver.executeScript('window.localStorage.clear();');
      await driver.navigate().refresh();
    });

    it('should play a game where X wins and score increments', async function () {
      if (!driver) this.skip();
      // Wait for app to be loaded
      await driver.wait(until.elementLocated(By.xpath("//h1[text()='TIC TAC TOE']")), 10000);
      
      // Wait a moment for players to load if they were fetched
      await driver.sleep(1000);

      const squares = await driver.findElements(By.css('button.h-16.w-16'));
      
      // X plays 0
      await squares[0].click();
      // O plays 4
      await squares[4].click();
      // X plays 1
      await squares[1].click();
      // O plays 5
      await squares[5].click();
      // X plays 2
      await squares[2].click();
      // O plays 6
      await squares[6].click();
      // X plays 3 (WINNING MOVE for 4x4 row 0)
      await squares[3].click();
      
      // Check Winner text
      const statusText = await driver.findElement(By.css('h2.uppercase')).getText();
      expect(statusText.toUpperCase()).to.include('WINNER');

      // Check Score
      const scoreElements = await driver.findElements(By.css('.absolute.-bottom-2.-right-2'));
      const scoreX = await scoreElements[0].getText();
      expect(scoreX).to.equal('1');
    });

    it('should handle mocked varied inputs from API (e.g., long name, missing image)', async function() {
      if (!driver) this.skip();
      
      await driver.executeScript(`
        const mockPlayers = {
          results: [
            {
              name: { first: "VeryLongFirstNameToBreakUI", last: "Doe" },
              picture: { large: "" } 
            },
            {
              name: { first: "O", last: "" },
              picture: { large: "https://randomuser.me/api/portraits/women/44.jpg" }
            }
          ]
        };
        window.localStorage.setItem('MOCK_PLAYERS', JSON.stringify(mockPlayers));
      `);
      await driver.navigate().refresh();
      
      await driver.wait(until.elementLocated(By.xpath("//h1[text()='TIC TAC TOE']")), 10000);
      
      // Check the long name is displayed
      const playerNames = await driver.findElements(By.css('.mt-3.font-bold'));
      const nameX = await playerNames[0].getText();
      
      expect(nameX).to.include('VeryLongFirstNameToBreakUI');
    });
  });
}
