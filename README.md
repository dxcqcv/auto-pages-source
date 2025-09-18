# Auto Image Slicing Tool

## Prerequisites

- Install the official Chrome browser version 50 or higher (note: simplified versions of Chrome are not supported)
- Check your system type. On Windows, right-click "Computer" from the Start menu. If it's a 32-bit operating system, please reinstall with a 64-bit system.
- Install node-v7.6.0-x64.msi from https://nodejs.org/en/blog/release/v7.6.0/
- For Windows systems, install globally:

npm install --global --production windows-build-tools


- For non-Windows systems, install according to the following steps:

On Unix:

    python (v2.7 recommended, v3.x.x is not supported)
    make
    A proper C/C++ compiler toolchain, like GCC


On Mac OS X:

    python (v2.7 recommended, v3.x.x is not supported) (already installed on Mac OS X)
    Xcode
    Install Command Line Tools via Xcode (found under Xcode -> Preferences -> Downloads)
    This step installs gcc and the related toolchain containing make



## Clone the Tool
git clone git@git.yqb.pub:operate/auto-pages.git

## Install the Tool
npm install

## Start the Tool
npm run start

## Tool Operation Instructions

1. The floating box in the bottom-left corner is the tool's operation panel. The first step is to `fill in the page title`, which displays the page's title.
2. The second step is to `fill in the project package name`, which modifies the name of the .izip file.
3. The third step is to click `Upload Visual Draft`, then select any image you want to slice. After selection, the background will automatically update to the chosen image. Only JPG format is supported for uploaded visual drafts.
4. The first time you click `Start Adding A Tags`, a default A tag (red box) will be automatically added, and the detailed input panel will expand. Note: subsequent A tags should be added by clicking `Continue Adding A Tags`.
5. When an A tag is added to the page, it will display with a red highlight border, and the number in its center is the sequence number of this A tag. When the A tag is highlighted, its specific parameters are displayed in the expanded panel. Note: only by clicking the number inside the red circle or right-clicking the red box can you select the A tag and make it red-highlighted. Important: only when the A tag is highlighted, double-clicking any part of the red box will turn it into a green box, allowing you to drag it anywhere. After dragging to the appropriate position, click to finish. Right-clicking any part of the red box will turn the A tag blue, allowing you to resize it. After adjusting to the appropriate size, click to finish.
6. In the expanded panel, the current A tag sequence number refers to the currently red-highlighted A tag (starting from 0). The `Locate` button moves the scrollbar to the currently highlighted A tag. The `Collapse` button reduces the panel to a star-shaped button, which can be clicked again to expand the panel. The `Delete` button removes the current A tag. The units for adjusting height, width, left offset, and top offset are all percentages. Changing the values in the input boxes will automatically update the A tag for fine adjustments. The link address input (can be a productID or a complete link; if the link doesn't contain history=y, the tool will automatically add it) and the tracking code input are for the current A tag's link and tracking code.
7. Clicking `Add Share` expands the sharing panel, which includes adding a share link, share content, share title, and share image (in JPG format). Note that the share link should not include the domain name, for example: `/activity/h5/xnghd/index.html`. The `App Share` switch in the sharing panel indicates whether App sharing is needed. If needed, click to highlight and enable it (default is grayed out and disabled). When enabled, a `Scene Code` input box will appear. Enter a custom scene code here, usually following the rule of project name plus creation date, such as `cocah170718`. After adding, you also need to send an email to CMS to configure the relevant App share image and corresponding copy. Please pay special attention to this.
8. Clicking `Align Right` will align the added box to the right; if already full width, it won't change. Other alignment options work similarly.

## Generate izip

After completing all operations, return to the command line window, press `ctrl+c` to stop the server, and execute the izip generation command:
npm run build

After execution, find the `dist` directory in the current folder. The file with the `.izip` extension is the final file.

## FAQ

1. Q: Uploading a visual draft shows the error `TypeError: Corrupt JPG, exceeded buffer limits`

   A: Do not use PS CC version to generate JPG images. Please use a lower version such as PS CS2 to regenerate the JPG image.

2. Q: Error when executing `npm run build`:
ERROR in static/js/index.57054d71bc6fa0938252.js from UglifyJs
Unexpected token: name (width) [./~/muse-uic/utils/index.js:33,6][static/js/index.57054d71bc6fa0938252.js:173,6]

   A: This error does not affect the packaged izip file. Please use the compilation-free version from the `pro` branch.

3. Q: The operation panel does not appear

   A: Switch to the installed version of Chrome browser; simplified versions of Chrome are not supported.

4. Q: `data.txt` appears empty

   A: In the slicing page, press `F12`, manually copy the DIV with class `wrapper` and all its child elements, then paste into the `data/data.txt` file. Finally, execute `npm run build` again. Since this bug occurs occasionally, please report the operation steps to help with the fix.

## Change Log

### v2.0
1. Fixed the error `TypeError: Corrupt JPG, exceeded buffer limits` when uploading visual drafts generated by PS CC
2. Added native in-app sharing functionality
3. Added `history=y` link suffix and changed to `yqb` domain

### v3.0
- Added option to continue previous operation
- Accidentally refreshed the page? No worries. Press `ctrl+c` to exit the current edit, restart with `npm run start`, and select `CONTINUE last one` to recover.

### v3.1
1. Changed inquirer's list to input because node doesn't support arrow keys on Windows
2. Fixed incorrect image address during continue operation by adding localhost domain

### v3.2
1. Updated webCollection timestamp
2. Default call to callNativeHeader, with scene code determining if native navigation bar right button has share functionality

### v3.2.1
- Removed activityId from share links

### v3.2.2
1. Updated webCollection timestamp
2. Fixed bug: share images were being rendered in the visual draft slicing loop

### v3.3
1. Added step 4.5: upload link file functionality. After adding all a tags, you can directly upload an xlsx file containing product IDs, with the order matching the a tag order. Requires installing the `node-xlsx` package.

   XLSX file format:
   
 <table>
<tr><td>123456</td></tr>
<tr><td>234567</td></tr>
<tr><td>345678</td></tr>
<tr><td>456789</td></tr>
</table>
```

    After clicking Add Share, automatically fill the share link based on the project package name
    When enabling the app share switch, automatically fill the scene code based on the project package name
