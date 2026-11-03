---
title: Understanding Canvas Layers
sidebar_position: 4
slug: /understanding-canvas-layers
keywords: [canvas]
---



## Front vs. Back {/* #40d4bb19df128036bb74ccc34d67448b */}


The Canvas Tool allows you to place multiple elements — images, speech bubbles, videos, and tables — on a single canvas. When two elements overlap, one will be in **front**, and one will be in the **back**. 


The front element will **hide** part of the back element.


For example, in (A), the bear is in **front** of the elephant, whereas in (B), the elephant is in front. In (A), the bear hides part of the elephant, and in (B), the elephant hides part of the bear. 


![](./understanding-canvas-layers.40d4bb19-df12-8047-bfb8-c14285eee84e.png)


Controlling which picture is in front and which is in back is done using the Layer command:


![](./understanding-canvas-layers.40d4bb19-df12-80d3-a2e1-dbe912b562aa.png)


When adjusting the layering of elements on a Canvas, it is critical to understand the following:


## Three Layers {/* #40d4bb19df128004ad4beb1b3ddbbda5 */}


**Bloom draws a page in three layers, and the Layer commands only reorder things within a layer.** 


And so, no command can move something into a different layer. In particular:

1. **Bottom layer:** pictures, plain rectangles and a table's cells and borders (with the page's background picture always at the very bottom).
2. **Middle layer:** the shapes Bloom draws for speech bubbles, thought bubbles and captions: their outline, their background colour and their tail.
3. **Top layer:** all text (in text boxes, bubbles and table cells) and videos.

So bringing a picture "to the front" puts it in front of the other pictures, but never in front of a bubble or any text. 


Sending a speech bubble "to the back" puts its shape behind the other bubbles' shapes, but its text still sits on top of everything in the lower layers. 


Text and videos take turns: whichever is further forward in the Layer order is in front.


A speech bubble with child bubbles (made with "Add Child Bubble") moves together with its children. 


On a game page, draggable pieces always stay in front of fixed ones, so you can reorder draggables among themselves and fixed pieces among themselves, but not mix the two.

