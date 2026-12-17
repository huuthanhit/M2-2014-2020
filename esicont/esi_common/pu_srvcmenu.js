function ChangeSrvc()
{
	var index = document.frm1.srvckbn.selectedIndex;
	parent.frames["left_menu"].location.href = new URL(LeftMenuList[index], window.location.href).href;
	parent.frames["main"].location.href = new URL("../esi_common/" + DefaultFileList[index], window.location.href).href;
	parent.frames["srvc_menu"].document.frm1.siecd.value = "";
}
