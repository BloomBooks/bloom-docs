---
title: Bloom 6.5 Beta Release Notes
sidebar_position: 1
slug: /release-notes-6-5
keywords: [Release Notes]
---



## AI Image Editing {/* #f1b79df9a99347ec8b047287d541475a */}


Subscription Tiers: Pro, Community, and Enterprise


Bloom now lets you use AI to work with images.  You can upgrade or localize the images in your book, or create new ones. 


![](./release-notes-6-5.3f24bb19-df12-8019-b608-d4dafaa8efdc.png)


We currently offer 15 tools, starting with the simple “Improve Quality”:


![](./release-notes-6-5.4394bb19-df12-8154-afe7-cc1d982352f5.png)


Use “How Much to Do” to choose how far Improve Quality goes. “Just sharpen” makes the picture larger and sharper and changes nothing else. “Sharpen and clean up” also removes the specks, stains, yellowed paper and blur that printing or scanning added. “Recreate” draws the picture again in the same style, which helps with very rough or tiny pictures; check faces and small details afterward.


![](./release-notes-6-5.4394bb19-df12-810c-b834-d2751c8a179b.png)


With the Change Text tool, you can finally translate even fancy text on covers:


![](./release-notes-6-5.3f24bb19-df12-804d-a8be-f1d1981d855e.png)


When creating new images or editing old ones, Bloom offers a number of styles to choose from:


![](./release-notes-6-5.3f24bb19-df12-8003-ac96-ce5e204dd34d.png)


If your book will be printed on an ordinary black-and-white printer or photocopier, the “Black & White for Printing” style redraws a colored picture as black ink on white paper, with hatching in place of shading.


You can also provide “reference images” which can be photos or drawings from the local community. The image generate will use these to help make the people and things in your images look familiar.


![](./release-notes-6-5.3f24bb19-df12-8008-846a-da29ad3833ec.png)


Edited images keep their credits (copyright, creator, and license). Bloom provides the very latest image generators from Google and Open AI, and they are very cheap at less than US $0.01 for new image, about US $0.06 for editing an image. However, we can’t pay this for you, so you’ll need to purchase credits through “Open Router”, our AI provider. There is a US $5 minimum.


## New Image Chooser {/* #36edf3a414c1446f9f2220d920cdc2e4 */}


We have rebuilt the window you use to find and choose images. It has a modern look, is easier to use, and displays crisply on high-resolution screens. If you’re online, you can search two popular sources of free images. The best thing: when you use and image, Bloom automatically preserves the copyright and credits of the image.


![](./release-notes-6-5.3d84bb19-df12-807e-8705-ff3f1189cdeb.png)


## New Line Art Transparency Setting {/* #3d84bb19df1280dc9dc8d3e4338340f2 */}


Bloom now does a much better job with black-and-white line art. It will automatically predict when if the image should be shown with a white background or directly on background color. If it guesses wrong, fix it with this menu:


![](./release-notes-6-5.3d84bb19-df12-80d3-aa2a-e1dff01ed12e.png)


Bloom also does a better job of making the background of line art transparent. Gray shading now becomes a lighter shade of the page color, instead of pale patches next to solid gray. The gray paper of a scanned drawing now disappears too. The row labeled "6.5 Final" is this release:


![](./release-notes-6-5.4104bb19-df12-8113-bdf1-c1ea0cde4134.jpg)


## Easier Image Credits {/* #6b75c87ed79d46548cbac8f952f15694 */}


When you set the copyright, creator, and license of an image, Bloom now offers to reuse the information you have already entered for other images in the book. You can also apply the information to every image in the book at once. And we dropped the annoying dialog that used to interrupt this workflow.


![](./release-notes-6-5.3dc4bb19-df12-80ea-99f8-dd5c184f9200.png)


## Improved Collection Chooser {/* #3dc4bb19df12806fa5c6d8ba521b274c */}


We modernized Bloom’s new collection chooser and made it tell you more about the status of your collections.


![](./release-notes-6-5.3dc4bb19-df12-804c-bd9f-dd894bb3eb4f.png)


## Sign In to Bloom {/* #f6eec689123e4127a9d6632db934868e */}


You can now sign in to your [BloomLibrary.org](http://bloomlibrary.org/) account right from Bloom’s main screen. Even if you are later offline, Bloom can remember who you are. Bloom doesn’t do much with this yet, but it will make some things simpler in the near future.


![](./release-notes-6-5.3dc4bb19-df12-80c2-9142-ccfbaabb6762.png)


## **Improved Page Size / Layout menu** {/* #3dc4bb19df128064a8f5ca012a0d724b */}


![](./release-notes-6-5.3dc4bb19-df12-8049-bb41-e2c108c2745b.png)


## Other Improvements {/* #c7feb429f7e246e68569575c94040e97 */}

- Some kinds of cleanup used to happen only when you visited each page in the Edit tab. Now the “Bring Book Up to Date” command does that cleanup for you, page by page.
- When you choose a language and script for a collection, Bloom now knows whether that script is written right-to-left and sets up the collection accordingly.
- **Sharper display on high-resolution screens.** Bloom is now fully “DPI aware”, so text and UI are crisp on high-resolution and mixed-resolution multi-monitor setups. This also fixes eyedropper color accuracy on such setups.
- **Remove character formatting.** A new command in the text formatting toolbar lets you clear character formatting (like stray bold or italics) from selected text.
- **Source text bubbles remember your last two language tabs**, so comparing sources is less fiddly.
- **BloomPUB Viewer** now works on Linux.
- The [docs.bloomlibrary.org](http://docs.bloomlibrary.org/) documentation site has been upgraded. It now includes AI-powered search.
- We made changes that move us towards our eventual cross-platform (i.e. mac) goal, including rebuilding the Image Toolbox and Open/Create Collection screen with cross-platform technology.
