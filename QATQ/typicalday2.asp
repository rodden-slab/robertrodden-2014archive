<%@LANGUAGE="VBSCRIPT" CODEPAGE="1252"%>
<html>
<link rel="STYLESHEET" type="text/css" href="style.css">
<script language="JavaScript" type="text/JavaScript">
<!--



function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}
//-->
</script>
<head>
<title>Typical Day 2</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<% 
Dim adoCon            'Holds the Database Connection Object
Dim rsUpdateEntry   'Holds the recordset for the record to be updated
Dim strSQL             'Holds the SQL query to query the database

Set adoCon = Server.CreateObject("ADODB.Connection")

'Set an active connection to the Connection object using a DSN-less connection
adoCon.Open "DRIVER={Microsoft Access Driver (*.mdb)}; DBQ=" & Server.MapPath("/Events/FGM2006/SCOT/QATQ.mdb")

'Create an ADO recordset object
Set rsUpdateEntry = Server.CreateObject("ADODB.Recordset")

'Initialise the strSQL variable with an SQL statement to query the database
strSQL = "SELECT Data.* FROM Data WHERE ID='" & session("Login") &"'"

'Set the cursor type we are using so we can navigate through the recordset
rsUpdateEntry.CursorType = 2

'Set the lock type so that the record is locked by ADO when it is updated
rsUpdateEntry.LockType = 3

'Open the recordset with the SQL query
rsUpdateEntry.Open strSQL, adoCon

'Update the record in the recordset

rsUpdateEntry.Fields("TDAY1") = Request.Form("V1")
rsUpdateEntry.Fields("TDAY2") = Request.Form("V2")
rsUpdateEntry.Fields("TDAY3") = Request.Form("V3")
rsUpdateEntry.Fields("TDAY4") = Request.Form("V4")
rsUpdateEntry.Fields("TDAY5") = Request.Form("V5")
rsUpdateEntry.Fields("TDAY6") = Request.Form("V6")

'Write the updated recordset to the database
rsUpdateEntry.Update

'Reset server objects
rsUpdateEntry.Close
Set rsUpdateEntry = Nothing
Set adoCon = Nothing


%>
</head>

<body>
<!-- ImageReady Slices (Untitled-1) -->
<form method="post" action="typicalday3.asp" onSubmit="POST">
  <table width="700" border="0" align="center" cellpadding="0" cellspacing="0">
    <tr>
      <td background="images/scot1.gif"><table width="700" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
        <tr>
          <td rowspan="2" align="left" valign="top"><img src="images/QATQ_01.gif" width="95" height="110" alt=""></td>
          <td height="35" align="left" valign="top"><img src="images/QATQ_02.gif" width="315" height="35" alt=""></td>
          <td align="left" valign="top"><img src="images/QATQ_03.gif" width="290" height="35" alt=""></td>
        </tr>
        <tr>
          <td colspan="2" align="left" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="8">
            <tr>
              <td><span class="style1">Instructions: Please read the following typical day scenarios and respond to the accompanying statements. The statements require that you rate your level of agreement or disagreement. Please circle the one response you feel best represents your opinion. <br>
                        <br>
                Strongly Agree (SA) Agree (A) Neutral (N) Disagree (D) Strongly Disagree (SD) </span></td>
            </tr>
          </table></td>
        </tr>
      </table>
          <table width="700" border="0" align="center" cellpadding="2" cellspacing="0">
            <tr>
              <td><table width="100%" border="0" cellspacing="0" cellpadding="2">
                  <tr>
                    <td>&nbsp;</td>
                  </tr>
                  <tr>
                    <td class="style1">John is an athletic trainer employed at a facility that caters to many patients with osteoporosis. John is unfamiliar with recent protocols addressing these conditions. The directing physician, Dr. Edward, offers to send John to an osteoporosis conference to acquire the necessary skills to work with this population. This will prevent Dr. Edward from referring patients to a different facility. John decides against attending the conference.</td>
                  </tr>
                  <tr>
                    <td><table border="0" align="center" cellpadding="2" cellspacing="0">
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SA</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">A</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">N</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">D</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SD</div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">7) I feel John made a quality decision.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V7" type="radio" value="5">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V7" type="radio" value="4">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V7" type="radio" value="3">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V7" type="radio" value="2">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V7" type="radio" value="1">
                          </div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">8) I would let John treat a loved one.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V8" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V8" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V8" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V8" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V8" type="radio" value="1">
                          </span></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">9) I feel the context of this scenario is  important.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V9" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V9" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V9" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V9" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V9" type="radio" value="1">
                          </span></div></td>
                        </tr>
                      </table>
                        <p>&nbsp;</p></td>
                  </tr>
                  <tr>
                    <td class="style1">The schools athletic director gives the head ATC, Eric, the option of setting operation hours for his athletic training facility. Either he can have the facility open for specific pre-scheduled treatments and rehabilitations between the hours of 9 am till 5 pm or he can incorporate an &quot;open door&quot; policy from the hours from 6 am till 10 pm. Eric chooses the 6 am till 10 pm &quot;open door&quot; schedule which encroaches on his athletic training staff and students personal and family times.</td>
                  </tr>
                  <tr>
                    <td><table border="0" align="center" cellpadding="2" cellspacing="0">
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SA</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">A</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">N</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">D</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SD</div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">10) I feel Eric made a quality decision.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V10" type="radio" value="5">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V10" type="radio" value="4">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V10" type="radio" value="3">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V10" type="radio" value="2">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V10" type="radio" value="1">
                          </div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">11) I would let Eric treat a loved one.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V11" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V11" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V11" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V11" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V11" type="radio" value="1">
                          </span></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">12) I feel the context of this scenario is  important.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V12" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V12" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V12" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V12" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V12" type="radio" value="1">
                          </span></div></td>
                        </tr>
                      </table>
                        <p>&nbsp;</p></td>
                  </tr>
              </table></td>
            </tr>
            <tr>
              <td><div align="center">
                  <input name="submit" type="submit" id="submit" value="Next">
                </div>
                  <br></td>
            </tr>
            <tr>
              <td><table width="500" border="0" align="right" cellpadding="0" cellspacing="0">
                  <tr>
                    <td><div align="right">Progress:<img src="images/spacer.gif" width="10" height="4"> </div></td>
                    <td width="200"><table width="200" border="0" align="center" cellpadding="0" cellspacing="0">
                        <tr>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                        </tr>
                    </table></td>
                    <td width="25">&nbsp;</td>
                  </tr>
              </table></td>
            </tr>
        </table></td>
    </tr>
  </table>
</form>
<!-- End ImageReady Slices -->

</body>
</html>
