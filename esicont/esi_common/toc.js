var framesTop = parent.parent;

var L_LoadingMsg_HTMLText = "Now Reading ";
var LoadDiv = '<DIV ONCLICK="loadFrame(true);" CLASS="clsLoadMsg">';
L_LoadingMsg_HTMLText = LoadDiv + L_LoadingMsg_HTMLText + "</DIV>";

function caps(){
    var UA = navigator.userAgent;
    if(UA.indexOf("MSIE") != -1){
        this.ie = true;
        var v = UA.charAt(UA.indexOf("MSIE") + 5);
        if(v == 2 ) this.ie2 = true;
        else if(v == 3 ) this.ie3 = true;
        else if(v == 4 ) this.ie4 = true;
        else if(v == 5 ) this.ie5 = true;
        if(this.ie4 || this.ie5) this.UL = true;
    }else if(UA.indexOf("Mozilla") != -1 && UA.indexOf("compatible") == -1){
        this.nav = true;
        var v = UA.charAt(UA.indexOf("Mozilla") + 8);
        if(v == 2 ) this.nav2 = true;
        else if(v == 3 ) this.nav3 = true;
        else if(v == 4 ) this.nav4 = true;
    }
    if(UA.indexOf("Windows 95") != -1 || UA.indexOf("Win95") != -1 || UA.indexOf("Win98") != -1 || UA.indexOf("Windows 98") != -1 || UA.indexOf("Windows NT") != -1) this.win32 = true;
    else if(UA.indexOf("Windows 3.1") != -1 || UA.indexOf("Win16") != -1) this.win16 = true;
    else if(UA.indexOf("Mac") != -1) this.anymac = true;
    else if(UA.indexOf("SunOS") != -1 || UA.indexOf("HP-UX") != -1 || UA.indexOf("X11") != -1) this.unix = true;
    else if(UA.indexOf("Windows CE") != -1) this.wince = true;
}

var bc = new caps();

var initialflag = 0;

var eCurrentObj = null;

var eSynchedNode = null;
var eCurrentUL = null;
var eCurrentLI = null;
var bLoading = false;

function getImagePrefix()
{
    var href = window.location.href;
    if(href.indexOf('/esicont/engine/') != -1 || href.indexOf('/esicont/mission/') != -1)
    {
        return "../../../esi_common/images/";
    }
    return "../../esi_common/images/";
}

function getOwnerLI(eUL)
{
    if (!eUL) return null;
    if (eUL.parentElement && eUL.parentElement.tagName.toUpperCase() === "LI")
    {
        return eUL.parentElement;
    }
    if (eUL.previousElementSibling && eUL.previousElementSibling.tagName.toUpperCase() === "LI")
    {
        return eUL.previousElementSibling;
    }
    return null;
}

function loadFrame( bStopLoad )
{
    if( "object" == typeof( eCurrentUL ) && eCurrentUL && !bStopLoad )
    {
        var hf = window.frames["hiddenframe"];
        var chunkEl = hf && hf.document ? hf.document.getElementById("chunk") : null;
        if (chunkEl)
        {
            eCurrentUL.innerHTML = chunkEl.innerHTML;
        }
        eCurrentUL = null;
        bLoading = false;
    }
    else if( "object" == typeof( eCurrentUL ) && eCurrentUL )
    {
        var ownerLI = getOwnerLI(eCurrentUL);
        if (ownerLI)
        {
            if (ownerLI.children[1]) ownerLI.children[1].className = "";
            if (ownerLI.children[0]) ownerLI.children[0].src = getImagePrefix() + "plus2.png";
            ownerLI.className = "kid";
        }
        eCurrentUL.className = "clsHidden";
        eCurrentUL.innerHTML = "";
        eCurrentUL = null;
        bLoading = false;
    }
    else
    {
        bLoading = false;
    }
    return;
}

function GetNextUL(eSrc)
{
    var eRef = eSrc;
    for(var i = 0; i < eRef.children.length; i++)
    {
        if("UL" == eRef.children[i].tagName.toUpperCase()) return eRef.children[i];
    }
    if(eRef.nextElementSibling && "UL" == eRef.nextElementSibling.tagName.toUpperCase())
    {
        return eRef.nextElementSibling;
    }
    return false;
}

function MarkSync(eSrc)
{
    if("object" == typeof(aNodeTree)) aNodeTree = null;
    if("LI" == eSrc.tagName.toUpperCase() && eSrc.children[1] && eSynchedNode != eSrc )
    {
        UnmarkSync();
        eSrc.children[1].style.fontWeight = "bold";
        eSynchedNode = eSrc;
    }
}

function UnmarkSync()
{
    if("object" == typeof(eSynchedNode) && eSynchedNode )
    {
        eSynchedNode.children[1].style.fontWeight = "normal";
        eSynchedNode = null;
    }
}

function MarkActive(eLI)
{
    if("object" == typeof( eLI ) && eLI && "LI" == eLI.tagName.toUpperCase() && eLI.children[1])
    {
        window.eCurrentLI = eLI;
        MarkInActive();
        if (window.eCurrentLI.children[1].target == "main" && initialflag == 1)
        {
            window.eCurrentLI.children[1].className = "clsCurrentLI";
            eCurrentObj = window.eCurrentLI;
        }
        initialflag = 1;
    }
}

function MarkInActive()
{
    if( "object" == typeof( eCurrentLI ) && eCurrentLI && "object" == typeof( eCurrentObj ) && eCurrentObj )
    {
        if (window.eCurrentLI.children[1].target == "main")
        {
            eCurrentObj.children[1].className = "";
            eCurrentObj = null;
        }
    }
}

function Navigate_URL( eSrc )
{
    var eLink = eSrc.parentElement.children[1];
    if (!eLink) return;
    var urlIdx = eLink.href ? eLink.href.indexOf( "URL=" ) : -1;
    var mainFrame = (framesTop && framesTop.frames && framesTop.frames["main"]) || (parent && parent.frames && parent.frames["main"]);

    if(mainFrame && "A" == eLink.tagName.toUpperCase() && urlIdx != -1 )
    {
        if(eLink.target=="main" || eLink.target=="_top")
        {
            mainFrame.location.href = eLink.href.substring( urlIdx + 4 );
        }
        else
        {
            window.open(eLink.href, eLink.target);
        }
        MarkSync(eSrc.parentElement);
    }
    else if(mainFrame && "A" == eLink.tagName.toUpperCase() && eLink.href.indexOf( "tocPath=" ) == -1)
    {
        if(eLink.target == "main")
        {
            var srvcFrame = parent && parent.frames ? parent.frames["srvc_menu"] : null;
            if (srvcFrame && srvcFrame.document && srvcFrame.document.frm1 && srvcFrame.document.frm1.siecd)
            {
                srvcFrame.document.frm1.siecd.value = eLink.name || "";
            }
            mainFrame.location.href = eLink.href;
        }
        else if( eLink.target == "_top" )
        {
            top.location.href = eLink.href;
            return;
        }
        MarkSync(eSrc.parentElement);
    }
    else if( eSynchedNode != eSrc.parentElement && ( urlIdx != -1 || ( eLink.href.indexOf( "javascript:" ) == -1 && eLink.href.indexOf( "tocPath=" ) == -1 ) ) )
    {
        MarkSync( eSrc.parentElement );
    }
}

function Image_Click( eSrc , bLeaveOpen )
{
    var eLink = eSrc.parentElement.children[1];

    if("noHand" != eSrc.className)
    {
        var eLI = eSrc.parentElement;
        MarkActive(eLI);
        var eUL = GetNextUL(eLI);
        if(eUL && "kidShown" == eLI.className)
        {
            // hide on-page kids
            if( !bLeaveOpen )
            {
                eLI.className = "kid";
                eUL.className = "clsHidden";
                eSrc.src = getImagePrefix() + "plus2.png";
            }
        }
        else if(eUL && eUL.children.length > 0 && "kid" == eLI.className)
        {
            // show on-page kids
            eLI.className = "kidShown";
            eUL.className = "clsShown";
            eSrc.src = getImagePrefix() + "minus2.png";
        }
        else if(eUL && "kid" == eLI.className)
        {
            // load off-page kids
            if( !bLoading )
            {
                bLoading = true;
                eLI.className = "kidShown";
                eUL.className = "clsShown";
                window.eCurrentUL = eUL;
                eSrc.src = getImagePrefix() + "minus2.png";
                eUL.innerHTML = L_LoadingMsg_HTMLText;
                var strLoc = eLink.href;
                window.frames["hiddenframe"].location.replace(strLoc);
            }
        }
    }
}

function Toc_click(evt)
{
    var e = evt || window.event;
    var target = e.target || e.srcElement;
    var eSrc = parentElementRepeatLI(target);
    if (eSrc == null)
    {
        return;
    }
    if (e.preventDefault) e.preventDefault();
    e.returnValue = false;

    var tag = eSrc.tagName.toUpperCase();
    if((tag == "A" || tag == "SPAN") && eSrc.parentElement && "LI" == eSrc.parentElement.tagName.toUpperCase())
    {
        var eImg = eSrc.parentElement.children[0];
        if(eImg)
        {
            Image_Click( eImg , false );
            Navigate_URL( eImg );
        }
    }
    else if(tag == "IMG")
    {
        Image_Click( eSrc , false );
        Navigate_URL( eSrc );
    }
    return false;
}

function Toc_dblclick()
{
    return;
}

function mouse_over(evt)
{
    var e = evt || window.event;
    var eSrc = e ? (e.target || e.srcElement) : null;
}

function window_load()
{
    var ulRootEl = document.getElementById("ulRoot");
    var objStyle = document.styleSheets[0];
    if(ulRootEl && objStyle)
    {
        window.eSynchedNode = document.getElementById("eSynchedNode");
        if (typeof objStyle.insertRule === "function")
        {
            objStyle.insertRule( "UL.clsHidden { display: none; }", 0 );
            objStyle.insertRule( "UL.hdn { display: none; }", 0 );
        }
        else if (objStyle.addRule)
        {
            objStyle.addRule( "UL.clsHidden" , "display:none" , 0 );
            objStyle.addRule( "UL.hdn" , "display:none" , 0 );
        }
        ulRootEl.onclick = Toc_click;
        ulRootEl.ondblclick = Toc_dblclick;
        document.onmouseover = mouse_over;
        if( window.eSynchedNode )
        {
            MarkActive(window.eSynchedNode);
            var bEl = window.eSynchedNode.getElementsByTagName("B")[0];
            if (bEl) bEl.outerHTML = bEl.innerHTML;
            window.scrollTo(0, window.eSynchedNode.offsetTop - (document.body.clientHeight / 2));
        }
        else
        {
            var firstLI = document.getElementsByTagName("LI")[0];
            if (firstLI) MarkActive(firstLI);
        }
    }
}

window.onload = window_load;

function NoOp()
{
    return;
}

// Repeat until parent is LI
function parentElementRepeatLI(eSrc)
{
    if (!eSrc || !eSrc.parentElement) return null;
    var tagName = eSrc.parentElement.tagName.toUpperCase();
    if(tagName == "LI")
    {
        return eSrc;
    }
    else if(tagName != "HTML")
    {
        return parentElementRepeatLI(eSrc.parentElement);
    }
    return null;
}
